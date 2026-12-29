"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

export const pillSpring = { type: "spring", stiffness: 370, damping: 24, mass: 0.85 } as const;

interface HoverSwapProps {
    icon: ReactNode;
    label: string;
    detail: string;
    href: string;
    avatar?: boolean;
}

export function HoverSwap({ icon, label, detail, href, avatar }: HoverSwapProps) {
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const reduced = useReducedMotion();
    const open = hovered || focused;
    const transition = reduced ? { duration: 0 } : pillSpring;

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label + " " + detail}
            data-open={open}
            layout={!reduced}
            initial={false}
            transition={transition}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            onPointerDown={event => {
                if (event.pointerType === "touch") setHovered(true);
            }}
            onPointerUp={event => {
                if (event.pointerType === "touch") setHovered(false);
            }}
            onPointerCancel={() => setHovered(false)}
            onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
            style={{ borderRadius: 999 }}
            className={cn(
                "peer relative inline-flex items-center gap-1.5 overflow-hidden whitespace-nowrap border text-[13px] font-medium leading-none shadow-xs",
                "@max-[21.5rem]:gap-1 @max-[21.5rem]:px-2 @max-[21.5rem]:text-xs",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-colors",
                open ? "h-8 border-primary/15 bg-accent dark:bg-primary/15 px-3 text-primary-text" : "h-7 border-foreground/10 bg-card/70 px-2.5 text-foreground",
            )}
        >
            <motion.span aria-hidden="true" layout={reduced ? false : "position"} transition={transition} className="relative grid size-4 place-items-center">
                <motion.span
                    initial={false}
                    animate={{ scale: avatar && open ? 0 : 1, rotate: open ? -12 : 0 }}
                    transition={transition}
                >
                    {icon}
                </motion.span>
                {avatar && (
                    <motion.span className="absolute inset-0" initial={false} animate={{ scale: open ? 1.1 : 0 }} transition={transition}>
                        <Image src="/lucypfp.jpg" alt="" width={16} height={16} className="size-full rounded-full object-cover" />
                    </motion.span>
                )}
            </motion.span>
            <motion.span
                key={open ? detail : label}
                aria-hidden="true"
                initial={reduced || !open ? false : { scale: 0.9, y: 3, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ ...transition, opacity: { duration: reduced ? 0 : 0.1 } }}
            >
                {open ? detail : label}
            </motion.span>
        </motion.a>
    );
}
