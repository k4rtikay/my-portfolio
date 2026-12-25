"use client";

import { useEffect, useRef } from "react";
import styles from "./banner.module.css";
import { twilightFilter } from "./cloud-palette";
import type { createCloudRenderer } from "./cloud-renderer";

export function CloudSky() {
    const sky = useRef<HTMLDivElement>(null);
    const clouds = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const scene = sky.current!;
        const sprites = clouds.current!;
        const surface = canvas.current!;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let renderer: ReturnType<typeof createCloudRenderer> = null;
        let status: "idle" | "loading" | "ready" | "unsupported" = "idle";
        let disposed = false;
        let visible = false;
        // Preserve the first swipe while the optional renderer is loading.
        const pending: PointerEvent[] = [];

        function stop() {
            pending.length = 0;
            renderer?.stop();
        }

        function updateVisibility() {
            const active = visible && !document.hidden && !motion.matches;
            scene.toggleAttribute("data-visible", active);
            if (!active) stop();
            else if (renderer) renderer.refresh();
            else if (status === "idle") void start();
        }

        async function start() {
            status = "loading";
            const atlas = new Image();
            atlas.src = "/clouds.webp";
            try {
                const [{ createCloudRenderer }] = await Promise.all([
                    import("./cloud-renderer"), atlas.decode(),
                ]);
                if (disposed || !scene.hasAttribute("data-visible")) {
                    status = "idle";
                    return;
                }
                renderer = createCloudRenderer(surface, sprites, atlas);
                status = renderer ? "ready" : "unsupported";
                for (const event of pending) renderer?.stroke(event);
                renderer?.refresh();
            } catch {
                // The CSS scene works without the optional shader or its chunk.
                status = "unsupported";
                surface.hidden = true;
            } finally {
                pending.length = 0;
            }
        }

        function interact(event: PointerEvent) {
            if (!event.isPrimary || !scene.hasAttribute("data-visible")) return;
            if (renderer) renderer.stroke(event);
            else if (status === "loading") {
                if (pending.length === 64) pending.shift();
                pending.push(event);
            }
        }

        function leave() {
            renderer?.endStroke();
        }

        function contextLost() {
            stop();
            renderer?.dispose();
            renderer = null;
            status = "unsupported";
        }

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateVisibility();
        });
        observer.observe(scene);
        // Update the palette before the browser captures the new theme.
        function refresh() {
            if (scene.hasAttribute("data-visible")) renderer?.refresh();
        }
        const theme = new MutationObserver(refresh);
        theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
        const resize = new ResizeObserver(refresh);
        resize.observe(scene);
        const events = new AbortController();
        const options = { signal: events.signal, passive: true };
        scene.addEventListener("pointermove", interact, options);
        scene.addEventListener("pointerdown", interact, options);
        scene.addEventListener("pointerleave", leave, options);
        scene.addEventListener("pointercancel", leave, options);
        surface.addEventListener("webglcontextlost", contextLost, options);
        motion.addEventListener("change", updateVisibility, options);
        document.addEventListener("visibilitychange", updateVisibility, options);

        return () => {
            disposed = true;
            observer.disconnect();
            theme.disconnect();
            resize.disconnect();
            events.abort();
            renderer?.dispose();
        };
    }, []);

    return (
        <div ref={sky} className={styles.sky}>
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <filter id="cloud-dusk" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="matrix" values={twilightFilter} />
                    </filter>
                </defs>
            </svg>
            <div ref={clouds} className={styles.clouds}>
                <span /><span /><span /><span /><span />
            </div>
            <canvas ref={canvas} hidden />
        </div>
    );
}
