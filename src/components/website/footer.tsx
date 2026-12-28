import { Meadow } from "./meadow";
import { twilightFilter } from "./cloud-palette";

export function Footer() {
    return (
        <footer className="relative isolate h-[clamp(14rem,9rem+22vw,19rem)] text-center">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <filter id="cloud-dusk" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="matrix" values={twilightFilter} />
                    </filter>
                </defs>
            </svg>
            <Meadow />
            <div className="relative pt-2">
                <p className="inline-flex items-center gap-2 font-semibold text-[1.375rem] text-primary-text">
                    Thanks for stopping by!
                    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none">
                        <path d="M10 21C9 18 1 11 2 6C3 1 9 3 11 10C15 3 22 2 22 8C22 13 14 17 10 21Z"
                            stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                    </svg>
                </p>
                <p className="mt-1 text-xs tracking-wide text-muted-foreground">© Kartikeya</p>
            </div>
        </footer>
    );
}
