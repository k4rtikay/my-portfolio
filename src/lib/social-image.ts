import { readFileSync } from "node:fs";
import { create } from "fontkit";
import sharp from "sharp";
import path from "node:path";

const inter = create(readFileSync(path.join(process.cwd(), "public/fonts/inter-latin.woff2")));
if (!("getVariation" in inter)) throw new Error("Expected a single Inter font");

const regular = inter.getVariation({ wght: 450 });
const semibold = inter.getVariation({ wght: 600 });
// Match the OpenType settings on body in globals.css.
const features = ["cv11", "ss03", "cv05", "cv06"];

function line(text: string, size: number, x: number, y: number, bold = false, mono = false) {
    const font = bold ? semibold : regular;
    const run = font.layout(text, mono ? [] : features);
    const scale = size / font.unitsPerEm;
    const cell = font.unitsPerEm * 0.66;
    const tracking = bold ? -40 : 0;
    const width = mono ? cell * run.glyphs.length : run.advanceWidth + tracking * (run.glyphs.length - 1);
    let cursor = -width / 2;
    const paths = run.glyphs.map((glyph, i) => {
        const { xAdvance, xOffset, yOffset } = run.positions[i];
        const left = cursor + xOffset + (mono ? (cell - glyph.advanceWidth) / 2 : 0);
        cursor += mono ? cell : xAdvance + tracking;
        return `<path transform="translate(${left} ${yOffset})" d="${glyph.path.toSVG()}"/>`;
    });
    return `<g transform="translate(${x} ${y + size * 0.34}) scale(${scale} ${-scale})">${paths.join("")}</g>`;
}

function articleTitle(title: string) {
    for (let size = 80; size >= 36; size -= 4) {
        const fits = (text: string) => semibold.layout(text, features).advanceWidth * size / semibold.unitsPerEm <= 864;
        const lines = [""];
        for (const word of title.split(/\s+/)) {
            const next = `${lines.at(-1)} ${word}`.trim();
            if (fits(next)) lines[lines.length - 1] = next;
            else lines.push(word);
        }
        if (lines.length * size * 1.1 <= 180 && lines.every(fits)) {
            return lines.map((text, i) =>
                line(text, size, 600, 300 + (i - (lines.length - 1) / 2) * size * 1.1, true)
            ).join("");
        }
    }
    // Cap unusually long titles, including single unbroken words.
    let prefix = title.slice(0, 64);
    while (semibold.layout(prefix + "…", features).advanceWidth * 36 / semibold.unitsPerEm > 864) {
        prefix = prefix.slice(0, -1);
    }
    return line(prefix + "…", 36, 600, 300, true);
}

async function sky(article: boolean) {
    // Reuse the five horizontal sprites from the homepage banner.
    const atlas = path.join(process.cwd(), "public/clouds.webp");
    const cloud = async (index: number, x: number, y: number, width: number) => {
        const png = await sharp(atlas).extract({ left: index * 540, top: 0, width: 540, height: 330 })
            .resize(width).png().toBuffer();
        return `<image x="${x}" y="${y}" width="${width}" height="${width * 330 / 540}"
            xlink:href="data:image/png;base64,${png.toString("base64")}"/>`;
    };
    const clouds = await Promise.all([
        cloud(0, -122, article ? -118 : -30, 480), cloud(2, 925, article ? -100 : -18, 380),
        cloud(1, 740, 8, 210), cloud(3, -135, 485, 400),
    ]);
    return `<defs>
        <linearGradient id="sky" x2="0" y2="1">
            <stop stop-color="#1985ee"/><stop offset="1" stop-color="#58acf7"/>
        </linearGradient>
        <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="1" fill="white" opacity=".32"/>
        </pattern>
    </defs>
    <rect width="1200" height="630" fill="url(#sky)"/>
    ${clouds.join("")}
    <path fill="url(#dots)" d="M13 13h65v604H13z M1122 13h65v604h-65z"/>`;
}

export async function socialImage(title: string, subtitle: string, article = false) {
    const captions = subtitle.split("\n");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
        width="1200" height="630" fill="white">
        ${await sky(article)}
        <path stroke="white" opacity=".24" d="M144 0V630 M1056 0V630 M78 204H1122 M78 406H1122"/>
        <path stroke="white" opacity=".6" stroke-width="2"
            d="M139 204h10m-5 -5v10 M1051 204h10m-5 -5v10 M139 406h10m-5 -5v10 M1051 406h10m-5 -5v10"/>
        ${article ? line("Kartikeya", 31, 240, 148, true) + line("Writing", 31, 975, 148, true) : ""}
        ${article ? articleTitle(title) : line(title, 110, 600, 299, true)}
        ${captions.map((text, i) => line(text, 37, 600, 452 + i * 43)).join("")}
        ${line("kmisra.dev", 23, 600, 564, false, true)}
    </svg>`;
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
