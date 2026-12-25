const ink = {
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
} as const;

// The frame extends 24px beyond either edge of the content column.
const margin = "pointer-events-none absolute hidden select-none text-primary-text/80 lg:block";

export function HeroNotes() {
    return (
        <>
            <svg {...ink} viewBox="0 0 144 100" className={`${margin} top-11 right-[calc(100%+24px)] w-[124px]`}>
                <text x="13" y="76" transform="rotate(-9 13 76)" fill="currentColor" stroke="none" fontSize="21" className="font-[family-name:var(--font-fraunces)]">
                    that’s me!
                </text>
                <path d="M66 46C74 23 107 9 137 15M126 6Q131 12 139 15L126 21" />
                <path d="M10 54l-5-5m14 1-2-8" />
            </svg>
            <svg {...ink} viewBox="0 0 96 146" className={`${margin} -top-10 left-[calc(100%+7px)] w-[91px]`}>
                {/* Continue the frame over alternating coils at x=18. */}
                <path fill="var(--background)" d="M44 21C12 24 49 53 18 62C-2 69-4 87 18 96Q37 100 22 105C-7 116 4 138 22 136Q35 135 36 124Q28 134 18 128Q10 122 24 115C55 101 43 91 18 85C10 82 13 77 18 75C63 63 40 37 49 34Z" />
                <path d="M18 61v15m0 30v13" stroke="var(--foreground)" strokeOpacity=".27" strokeWidth="1" />
                <path d="M27 59l4 4m2-11 5 2M12 88l3-4m11 25 2 3" />
                <path fill="var(--background)" d="M38 26C35 14 49 9 60 15Q77 16 75 28C74 41 38 41 38 26Z" />
                <g fill="var(--background)">
                    <ellipse cx="47" cy="15" rx="7" ry="8" />
                    <ellipse cx="60" cy="14" rx="6" ry="7" />
                </g>
                <path strokeWidth="3.5" d="M50 16v.7M59 16v.7" />
                <path d="M52 28q6 5 17 0m-4 2q9 9 17 6l5-4m-5 4 5 3M67 22h.3m4 0h.3" />
                <path d="M76 12l4-5m0 10 7-2" />
            </svg>
        </>
    );
}

export function Sprout() {
    return (
        <svg {...ink} viewBox="0 0 84 116" className={`${margin} top-9 right-[calc(100%+9px)] w-[80px]`}>
            <path d="M68 108C36 91 98 76 68 60Q41 46 41 23M76 68q-12 10-27 0" />
            <path fill="var(--background)" d="M55 49Q22 56 15 30Q44 29 55 49ZM49 68Q31 71 26 56Q44 53 49 68ZM66 89Q47 97 42 84Q57 78 66 89Z" />
            <path d="M54 49L31 39M49 68l-11-6m29 27-11-2M46 39q15-3 16-17-17 1-16 17Z" />
            <path fill="var(--background)" d="M33 12C28 1 42 0 42 10C51 2 57 14 47 17C55 26 42 30 39 21C35 30 24 24 31 17C21 19 21 7 33 12Z" />
            <circle cx="38" cy="15" r="3" />
            <path d="M10 11v8m-4-4h8m4 57v5m-2.5-2.5h5" />
        </svg>
    );
}

export function ProjectNotes() {
    return (
        <svg {...ink} viewBox="0 0 144 100" className={`${margin} top-5 left-[calc(100%+24px)] w-[124px]`}>
            <text x="31" y="25" transform="rotate(7 31 25)" fill="currentColor" stroke="none" fontSize="20" className="font-[family-name:var(--font-fraunces)]">
                take a peek
            </text>
            <path d="M91 46C89 70 41 85 7 73M17 67L5 73L15 83" />
        </svg>
    );
}

export function PeekingCat() {
    return (
        <svg {...ink} viewBox="0 0 96 108" className={`${margin} top-12 right-[calc(100%+9px)] w-[91px]`}>
            {/* The face stops at the edge, but both paws curl over it. */}
            <path fill="var(--background)" d="M80 22L70 5L58 21Q49 21 40 28L19 24L26 47C19 65 43 78 64 71Q51 81 55 95Q69 96 80 83" />
            <path d="M27 31l8 1-6 6M66 19l4-6 4 7M44 27l4 5m2-8 3 5" />
            <g transform="rotate(-22 53 48)">
                <path strokeWidth="4.5" d="M41 46v1M65 46v1" />
                <path d="M51 50h4l-2 2Zm2 2q-3 6-6 2m6-2q3 6 6 2M31 51l-12-3m13 7-11 2M73 51l6-2" />
                <path opacity=".45" d="M34 51l-2 3m6-3-2 3m32-3-2 3m6-3-2 3" />
            </g>
            <path fill="var(--background)" d="M80 32C60 34 68 16 81 18C90 18 91 32 80 32ZM80 81C58 82 63 65 79 65C93 65 92 82 80 81Z" />
            <path d="M78 31v-4m5 4v-4m-5 53v-4m6 4v-4M12 47l-8-2m10-6-6-6" />
        </svg>
    );
}
