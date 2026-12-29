"use client";

import { useEffect, useRef } from "react";
import styles from "./kaomoji.module.css";

const actions = [
    { name: "blink", weight: 35 },
    { name: "wave", weight: 30 },
    { name: "happy", weight: 20 },
    { name: "tilt", weight: 15 },
];

function nextAction(previous?: string) {
    const choices = actions.filter(action => action.name !== previous);
    const total = choices.reduce((sum, action) => sum + action.weight, 0);
    let draw = Math.random() * total;
    for (const action of choices) {
        draw -= action.weight;
        if (draw < 0) return action.name;
    }
    return choices[0].name;
}

export function Kaomoji() {
    const face = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const svg = face.current;
        if (!svg) return;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        let timer: number | undefined;
        const syncMotion = () => {
            window.clearInterval(timer);
            delete svg.dataset.action;
            if (reduced.matches) return;
            timer = window.setInterval(() => {
                svg.dataset.action = nextAction(svg.dataset.action);
            }, 3500);
        };
        syncMotion();
        reduced.addEventListener("change", syncMotion);
        return () => {
            window.clearInterval(timer);
            reduced.removeEventListener("change", syncMotion);
        };
    }, []);

    return (
        <svg
            ref={face}
            aria-hidden="true"
            viewBox="0 0 56 24"
            className={`${styles.face} ml-1.5 inline-block h-[18px] w-[42px] overflow-visible align-middle text-foreground`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
        >
            <path d="M6 3Q-1 12 6 21M36 3Q43 12 36 21" />
            <g className={styles.eyes} fill="currentColor" stroke="none">
                <circle cx="13" cy="11" r="1.65" />
                <circle cx="29" cy="11" r="1.65" />
            </g>
            <path className={styles.squint} d="M10.5 12q2.5-5 5 0M26.5 12q2.5-5 5 0" />
            <path d="M17.5 13Q21 19 24.5 13" />
            <path d="M9 15h3M30 15h3" strokeWidth="2.5" className={`${styles.blush} text-rose-400`} />
            <path className={styles.hand} d="M42 18Q49 15 50 7" />
        </svg>
    );
}
