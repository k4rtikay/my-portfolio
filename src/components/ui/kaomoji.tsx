import styles from "./kaomoji.module.css";

export function Kaomoji() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 56 24"
            className="h-6 w-14 shrink-0 text-foreground"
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
            <path d="M17.5 13Q21 19 24.5 13" />
            <path d="M9 15h3M30 15h3" strokeWidth="2.5" className="text-rose-400/70" />
            <path className={styles.hand} d="M42 18Q49 15 50 7" />
        </svg>
    );
}
