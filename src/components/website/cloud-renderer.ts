import { twilight } from "./cloud-palette";

// Keep fractional CSS positions through rasterization, even on low-DPI displays.
const vertex = `#version 300 es
uniform vec4 rect;
out vec2 uv;
void main() {
    uv = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    vec2 position = rect.xy + uv * rect.zw;
    gl_Position = vec4(position * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D atlas;
uniform sampler2D wake;
uniform float column;
uniform bool dark;
uniform vec4 palette[3];
uniform vec2 screen;
uniform vec2 sprite;
uniform float time;
uniform bool slicing;
in vec2 uv;
out vec4 color;

vec4 cloud(vec2 source) {
    vec2 pos = clamp(source, 0.002, 0.998);
    vec4 sampleColor = texture(atlas, vec2((column + pos.x) / 5.0, pos.y));
    if (dark) {
        // The texture is premultiplied: scale the offsets by alpha as well.
        vec3 tint = vec3(dot(palette[0], sampleColor),
                         dot(palette[1], sampleColor),
                         dot(palette[2], sampleColor));
        sampleColor.rgb = clamp(tint, 0.0, sampleColor.a);
    }
    return sampleColor;
}

void main() {
    if (!slicing) {
        color = cloud(uv);
        return;
    }
    vec2 p = vec2(gl_FragCoord.x, screen.y - gl_FragCoord.y) / screen.y;
    // Vary the cut edge at two scales, leaving the rest of the image still.
    vec2 eddy = sin(p.yx * 39.0 + time + sin(p * 22.0)) * 0.014
              + sin(p.yx * 107.0 - time * 1.5 + sin(p * 61.0)) * 0.006;
    vec2 scale = vec2(screen.y / screen.x, 1.0);
    vec2 at = (p + eddy) * scale;
    vec2 dx = vec2(0.03 * scale.x, 0.0);
    vec2 dy = vec2(0.0, 0.03);
    float force = texture(wake, at).r;
    // The density gradient points back towards the stroke on either side.
    // Pull samples from that direction to push the two cloud edges apart.
    vec2 grad = vec2(texture(wake, at + dx).r - texture(wake, at - dx).r,
                     texture(wake, at + dy).r - texture(wake, at - dy).r);
    vec2 source = uv + (0.095 * grad + eddy * force) * screen.y / sprite;
    color = cloud(source) * (1.0 - smoothstep(0.12, 0.58, force));
}`;

const width = 160;
const height = 72;

type Paint = (pixels: Uint8Array | null, bounds: DOMRect, ratio: number, now: number) => void;

function createWebGL(canvas: HTMLCanvasElement, layers: Element[], atlas: HTMLImageElement) {
    const gl = canvas.getContext("webgl2", { antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return null;
    const program = gl.createProgram();
    if (!program) return null;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
        const shader = gl.createShader(type);
        if (!shader) {
            gl.deleteProgram(program);
            return null;
        }
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return null;
    }
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const screen = uniform("screen");
    const sprite = uniform("sprite");
    const column = uniform("column");
    const dark = uniform("dark");
    gl.uniform4fv(uniform("palette[0]"), twilight.flat());
    const time = uniform("time");
    const rectangle = uniform("rect");
    const slicing = uniform("slicing");
    const texture = (unit: number, name: string) => {
        const tex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(uniform(name), unit);
        return tex;
    };
    const image = texture(0, "atlas");
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    const wake = texture(1, "wake");
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, width, height);

    const paint: Paint = (pixels, bounds, ratio, now) => {
        gl.uniform1i(dark, document.documentElement.classList.contains("dark") ? 1 : 0);
        gl.uniform1i(slicing, pixels ? 1 : 0);
        if (pixels) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, gl.RED, gl.UNSIGNED_BYTE, pixels);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(screen, canvas.width, canvas.height);
        gl.uniform1f(time, now * 0.0015);
        layers.forEach((layer, index) => {
            const rect = layer.getBoundingClientRect();
            gl.uniform4f(rectangle,
                (rect.left - bounds.left) / bounds.width, (rect.top - bounds.top) / bounds.height,
                rect.width / bounds.width, rect.height / bounds.height);
            gl.uniform1f(column, index);
            gl.uniform2f(sprite, rect.width * ratio, rect.height * ratio);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        });
    };
    return {
        paint,
        dispose() {
            gl.deleteTexture(image);
            gl.deleteTexture(wake);
            gl.deleteProgram(program);
        },
    };
}

// Preserve the cut and recovery without GPU displacement when WebGL is unavailable.
function create2D(canvas: HTMLCanvasElement, layers: Element[], atlas: HTMLImageElement) {
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    mask.width = width;
    mask.height = height;
    const trail = mask.getContext("2d");
    if (!ctx || !trail) return null;
    const field = trail.createImageData(width, height);
    const sw = atlas.naturalWidth / layers.length;
    const sh = atlas.naturalHeight;
    const paint: Paint = (pixels, bounds, ratio) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        layers.forEach((layer, index) => {
            const rect = layer.getBoundingClientRect();
            ctx.drawImage(atlas, index * sw, 0, sw, sh,
                (rect.left - bounds.left) * ratio, (rect.top - bounds.top) * ratio,
                rect.width * ratio, rect.height * ratio);
        });
        if (!pixels) return;
        for (let i = 0; i < pixels.length; i++) {
            const t = Math.max(0, Math.min(1, (pixels[i] / 255 - 0.12) / 0.46));
            field.data[i * 4 + 3] = 255 * t * t * (3 - 2 * t);
        }
        trail.putImageData(field, 0, 0);
        ctx.globalCompositeOperation = "destination-out";
        ctx.drawImage(mask, 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
    };
    return { paint };
}

export function createCloudRenderer(canvas: HTMLCanvasElement, clouds: HTMLElement, atlas: HTMLImageElement) {
    const layers = Array.from(clouds.children);
    const gpu = createWebGL(canvas, layers, atlas);
    canvas.toggleAttribute("data-webgl", !!gpu);
    const renderer = gpu ?? create2D(canvas, layers, atlas);
    if (!renderer) return null;

    // A small pressure field keeps work bounded regardless of stroke length.
    const pressure = new Float32Array(width * height);
    const pixels = new Uint8Array(pressure.length);
    let previous: { x: number; y: number } | null = null;
    let frame = 0;
    let idleTimer = 0;
    let lastStroke = -Infinity;
    let lastFrame = 0;

    const stop = () => {
        cancelAnimationFrame(frame);
        clearTimeout(idleTimer);
        frame = 0;
        lastStroke = -Infinity;
        previous = null;
        pressure.fill(0);
        canvas.hidden = true;
    };

    const draw = (now: number) => {
        frame = 0;
        const active = now - lastStroke < 2400;
        const bounds = clouds.getBoundingClientRect();
        const ratio = Math.min(devicePixelRatio, 1.5);
        const w = Math.round(bounds.width * ratio);
        const h = Math.round(bounds.height * ratio);
        if (!w || !h) return stop();
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
        // Linear decay keeps the center clear for a second before it closes.
        const fade = Math.max(0, now - lastFrame) / 2400;
        lastFrame = now;
        if (active) {
            for (let i = 0; i < pixels.length; i++) {
                pressure[i] = Math.max(0, pressure[i] - fade);
                pixels[i] = Math.round(pressure[i] * 255);
            }
        }
        renderer.paint(active ? pixels : null, bounds, ratio, now);
        canvas.hidden = false;
        // Drift is only a few pixels per second. Skip the wake and its texture
        // upload entirely between gestures, without swapping out the canvas.
        if (active) frame = requestAnimationFrame(draw);
        else idleTimer = window.setTimeout(requestDraw, 80);
    };

    function requestDraw() {
        clearTimeout(idleTimer);
        if (!frame) frame = requestAnimationFrame(draw);
    }

    const refresh = () => {
        clearTimeout(idleTimer);
        cancelAnimationFrame(frame);
        draw(performance.now());
    };

    const stroke = (event: PointerEvent) => {
        const bounds = clouds.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * width;
        const y = (event.clientY - bounds.top) / bounds.height * height;
        const now = performance.now();
        if (now - lastStroke >= 2400) {
            pressure.fill(0);
            lastFrame = now;
        }
        const start = previous && now - lastStroke < 120 ? previous : { x, y };
        const dx = x - start.x;
        const dy = y - start.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 2));
        const radius = event.pointerType === "touch" ? 15 : 7.2;
        const rx = radius * width / height * bounds.height / bounds.width;
        for (let step = 1; step <= steps; step++) {
            const cx = start.x + dx * step / steps;
            const cy = start.y + dy * step / steps;
            for (let j = Math.max(0, Math.floor(cy - radius)); j < Math.min(height, cy + radius); j++) {
                for (let i = Math.max(0, Math.floor(cx - rx)); i < Math.min(width, cx + rx); i++) {
                    const d = ((i + 0.5 - cx) / rx) ** 2 + ((j + 0.5 - cy) / radius) ** 2;
                    const k = j * width + i;
                    pressure[k] = Math.max(pressure[k], Math.max(0, 1 - d) ** 2);
                }
            }
        }
        previous = { x, y };
        lastStroke = now;
        requestDraw();
    };

    return {
        stroke, stop, refresh,
        endStroke() { previous = null; },
        dispose() {
            stop();
            gpu?.dispose();
        },
    };
}
