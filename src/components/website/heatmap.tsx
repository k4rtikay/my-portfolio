"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useTheme } from "next-themes";
import { cloneElement, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ActivityCalendar, type Activity } from "react-activity-calendar";
import { PeekingCat } from "./margin-notes";

const heatmapTheme = {
    light: ["#e4e9ef", "#b6d9ff", "#66afff", "var(--primary)", "var(--primary-text)"],
    dark: ["#212832", "#103d70", "#075db4", "var(--primary)", "var(--primary-text)"],
};

const emptySubscribe = () => () => {};
const dayFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function ContributionGrid({ children }: { children: ReactNode }) {
    const grid = useRef<HTMLDivElement>(null);
    const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);

    useLayoutEffect(() => {
        const scroller = grid.current?.querySelector(".react-activity-calendar__scroll-container");
        if (!scroller) return;
        scroller.scrollLeft = scroller.scrollWidth;

        function updateEdges() {
            if (!scroller) return;
            scroller.toggleAttribute("data-more-left", scroller.scrollLeft > 1);
            scroller.toggleAttribute("data-more-right", scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1);
        }
        updateEdges();
        const observer = new ResizeObserver(updateEdges);
        observer.observe(scroller);
        scroller.addEventListener("scroll", updateEdges);
        return () => {
            observer.disconnect();
            scroller.removeEventListener("scroll", updateEdges);
        };
    }, []);

    useEffect(() => {
        if (!tip) return;
        function dismiss(event: PointerEvent) {
            if (!grid.current?.contains(event.target as Node)) setTip(null);
        }
        document.addEventListener("pointerdown", dismiss);
        return () => document.removeEventListener("pointerdown", dismiss);
    }, [tip]);

    function inspect(target: EventTarget) {
        const text = target instanceof SVGRectElement && target.getAttribute("aria-label");
        if (!text || !grid.current) return setTip(null);
        const cell = target.getBoundingClientRect();
        const bounds = grid.current.getBoundingClientRect();
        setTip({ text, x: cell.left - bounds.left + cell.width / 2, y: cell.top - bounds.top });
    }

    return (
        <div
            ref={grid}
            className="relative text-muted-foreground [&>article]:mx-auto"
            onPointerOver={event => { if (event.pointerType === "mouse") inspect(event.target); }}
            onPointerLeave={event => { if (event.pointerType === "mouse") setTip(null); }}
            onClick={event => inspect(event.target)}
            onFocus={event => inspect(event.target)}
            onBlur={() => setTip(null)}
            onScrollCapture={() => {
                const focused = grid.current?.querySelector("rect:focus-visible");
                if (focused) inspect(focused);
                else setTip(null);
            }}
            onKeyDown={event => {
                if (event.key === "Escape") setTip(null);
                const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
                if (!step || !(event.target instanceof SVGRectElement)) return;
                event.preventDefault();
                const cells = Array.from(event.currentTarget.querySelectorAll<SVGRectElement>("rect[data-date]"));
                const next = cells[cells.indexOf(event.target) + step];
                next?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
                next?.focus({ preventScroll: true });
            }}
        >
            {children}
            {tip && (
                <div
                    role="tooltip"
                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-foreground px-2.5 py-1.5 text-xs whitespace-nowrap text-background shadow-sm"
                    style={{ left: `clamp(108px, ${tip.x}px, 100% - 108px)`, top: tip.y - 7 }}
                >
                    {tip.text}
                </div>
            )}
        </div>
    );
}

export function HeatmapUI({ data }: { data: Activity[] }) {
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

    if (!data?.length) return null;

    return (
        <section aria-labelledby="activity" className="relative">
            <PeekingCat />
            <div className="mb-4 flex items-center justify-between">
                <h2 id="activity" className="font-[family-name:var(--font-fraunces)] text-lg tracking-wider">
                    Activity
                </h2>
                <a
                    href="https://github.com/k4rtikay"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View k4rtikay on GitHub"
                    className="flex items-center gap-1.5 rounded-md py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary-text focus-visible:outline-ring"
                >
                    <Github size={15} aria-hidden="true" />
                    @k4rtikay
                    <ArrowUpRight size={14} aria-hidden="true" />
                </a>
            </div>
            <div className="rounded-3xl border bg-card/70 p-4 shadow-xs">
                <ContributionGrid>
                    <ActivityCalendar
                        data={data}
                        fontSize={12}
                        blockSize={8.5}
                        blockMargin={2.2}
                        blockRadius={2.2}
                        colorScheme={mounted && resolvedTheme === "light" ? "light" : "dark"}
                        theme={heatmapTheme}
                        labels={{ totalCount: "{{count}} contributions" }}
                        renderBlock={(block, { date, count }) => cloneElement(block, {
                            tabIndex: date === data[data.length - 1].date ? 0 : -1,
                            role: "img",
                            "aria-label": `${count} contribution${count === 1 ? "" : "s"} on ${dayFormat.format(new Date(date))}`,
                        })}
                    />
                </ContributionGrid>
            </div>
        </section>
    );
}
