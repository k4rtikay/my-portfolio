"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import styles from "./meadow.module.css";

// Sprite column, row, position along the bank (%) and width (%).
const plants = [
    [0, 1, 4, 14], [0, 0, 6, 11], [1, 0, 14, 10], [2, 0, 10, 10],
    [0, 1, 20, 10], [2, 1, 24, 8], [1, 1, 31, 8], [2, 0, 37, 8],
    [0, 1, 43, 7], [0, 0, 46, 5], [2, 1, 51, 8], [2, 0, 56, 9],
    [1, 1, 62, 7], [0, 1, 68, 9], [2, 0, 71, 11], [2, 1, 77, 9],
    [1, 1, 85, 12], [0, 1, 91, 14], [1, 0, 93, 13], [2, 0, 97, 12],
];

export function Meadow() {
    const scene = useRef<HTMLDivElement>(null);
    const bed = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const meadow = scene.current!;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        const preload = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            meadow.setAttribute("data-ready", "");
            preload.disconnect();
        }, { rootMargin: "600px" });
        preload.observe(meadow);

        function update() {
            const active = visible && !motion.matches && !document.hidden;
            meadow.toggleAttribute("data-active", active);
            if (!active) {
                for (const plant of bed.current?.children ?? []) {
                    plant.getAnimations().forEach(animation => animation.cancel());
                }
            }
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        observer.observe(meadow);
        motion.addEventListener("change", update);
        document.addEventListener("visibilitychange", update);
        return () => {
            preload.disconnect();
            observer.disconnect();
            motion.removeEventListener("change", update);
            document.removeEventListener("visibilitychange", update);
        };
    }, []);

    function brush(event: PointerEvent<HTMLDivElement>) {
        if (!scene.current?.hasAttribute("data-active") || !event.isPrimary) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 100;
        const y = bounds.bottom - event.clientY;
        const radius = Math.min(36, bounds.width * 0.06);
        plants.forEach(([, , center, width], i) => {
            const distance = (x - center) * bounds.width / 100;
            if (Math.abs(distance) > radius || y > bounds.width * width / 100 + 12) return;
            const plant = event.currentTarget.children[i];
            if (plant.getAnimations().length) return;
            const strength = 1 - 0.45 * Math.abs(distance) / radius;
            const bend = (distance < 0 ? -1 : 1) * (8 + width / 4) * strength;
            plant.animate([
                { transform: "skewX(0deg)", easing: "ease-in-out" },
                { transform: `skewX(${bend}deg)`, offset: 0.25, easing: "ease-in-out" },
                { transform: `skewX(${-bend * 0.14}deg)`, offset: 0.68, easing: "ease-in-out" },
                { transform: "skewX(0deg)" },
            ], { duration: 1200 });
        });
    }

    return (
        <div aria-hidden="true" className={styles.meadow} ref={scene}>
            <div className={styles.valley} />
            <div className={styles.cloud} />
            <div className={styles.cloud} />
            <svg className={styles.butterfly} width="19" height="16" viewBox="0 0 24 20" fill="#ffca39">
                <path d="M12 15Q-1 -6 1 6T7 14Q4 19 12 16" />
                <path d="M12 15Q26 -6 23 6T17 14Q20 19 12 16" />
                <path d="M12 17L12 11" stroke="#995327" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <div className={styles.bed} ref={bed} onPointerMove={brush} onPointerDown={brush}>
                {plants.map(([column, row, x, size], i) => (
                    <div className={styles.plant} key={x} style={{ left: x + "%", width: `calc(${size}% + var(--extra))` }}>
                        <div style={{
                            backgroundPosition: `${column * 50}% ${row * 100}%`,
                            animationDelay: `${-7 + x * 0.04}s`,
                            animationDuration: `${5.8 + (i % 4) * 0.45}s`,
                        }} />
                    </div>
                ))}
            </div>
            <div className={styles.fireflies}>
                <span /><span /><span /><span /><span />
            </div>
        </div>
    );
}
