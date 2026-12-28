"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

const MotionLink = motion.create(Link);

export function SeeMore() {
    const reduced = useReducedMotion();
    const transition = reduced
        ? { duration: 0 }
        : { type: "spring" as const, stiffness: 340, damping: 23 };

    return (
        <MotionLink
            href="/blog"
            aria-label="See more writing"
            className="inline-flex min-h-11 items-center overflow-hidden pl-6 text-sm font-medium text-primary-text"
            initial="rest"
            animate="rest"
            whileHover="reveal"
            whileFocus="reveal"
        >
            <motion.span
                className="relative flex items-center"
                variants={{ rest: { x: 0 }, reveal: { x: -20 } }}
                transition={transition}
            >
                See more
                <motion.span
                    aria-hidden="true"
                    className="absolute left-full ml-1"
                    variants={{ rest: { opacity: 0 }, reveal: { opacity: 1 } }}
                    transition={transition}
                >
                    <ArrowRight size={16} />
                </motion.span>
            </motion.span>
        </MotionLink>
    );
}
