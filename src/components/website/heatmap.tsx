"use client";

import { ActivityCalendar, type Activity } from "react-activity-calendar";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

const heatmapTheme = {
    light: ["#e4e9ef", "#b6d9ff", "#66afff", "var(--primary)", "var(--primary-text)"],
    dark: ["#212832", "#103d70", "#075db4", "var(--primary)", "var(--primary-text)"],
};

const emptySubscribe = () => () => {};

export function HeatmapUI({ data }: { data: Activity[] }) {
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    if (!data || data.length === 0) return null;

    return (
        <section>
            <h2 className="font-[family-name:var(--font-fraunces)] text-lg text-foreground tracking-wide mb-6">
                Activity
            </h2>
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="relative z-[1] w-full overflow-x-auto heatmap-scroll px-4 hover:scale-101 transition-transform duration-240 ease-out [-webkit-mask-image:linear-gradient(to_right,black_85%,transparent_100%)] [mask-image:linear-gradient(to_right,black_85%,transparent_100%)] md:[-webkit-mask-image:none] md:[mask-image:none]">
                <ActivityCalendar
                    data={data}
                    fontSize={10}
                    blockSize={8.5}
                    blockMargin={2.2}
                    blockRadius={2.2}
                    colorScheme={!mounted ? "dark" : resolvedTheme === "dark" ? "dark" : "light"}
                    theme={heatmapTheme}
                    labels={{
                        totalCount: "{{count}} contributions in the last year",
                    }}
                />
            </motion.div>
        </section>
    );
}