"use client";

import { github, profiles, twitter } from "@/lib/site";
import { Github, Mail, Twitter } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { HoverSwap, pillSpring } from "./hover-swap";

export function Contact() {
    const reduced = useReducedMotion();

    return (
        <section aria-labelledby="contact">
            <h2 className="font-semibold text-lg text-foreground tracking-tight mb-4" id="contact">
                Connect
            </h2>

            <LayoutGroup>
                <div className="@container space-y-2.5 text-sm text-muted-foreground">
                    <p className="flex min-h-9 flex-wrap items-center gap-x-1.5 gap-y-2">
                        <HoverSwap
                            icon={<Mail size={15} className="text-primary" />}
                            label="Email me"
                            detail="k4rtikweb@gmail.com"
                            href="mailto:k4rtikweb@gmail.com"
                        />
                        <motion.span
                            className="whitespace-nowrap @max-[28rem]:peer-data-[open=true]:[&>span]:hidden"
                            layout={reduced ? false : "position"}
                            transition={pillSpring}
                        >
                            or<span className="@max-[20rem]:hidden"> reach out <span className="@max-[23rem]:hidden">to me </span>on</span>
                        </motion.span>
                        <HoverSwap
                            icon={<Twitter size={15} className="text-primary" />}
                            label="Twitter"
                            detail={`@${twitter}`}
                            href={profiles.twitter}
                            avatar
                        />
                    </p>
                    <p className="flex min-h-9 flex-wrap items-center gap-x-1.5 gap-y-2">
                        <span className="first-letter:uppercase"><span className="@max-[20.5rem]:hidden">You can </span>see more of my work on</span>
                        <HoverSwap
                            icon={<Github size={15} />}
                            label="GitHub"
                            detail={`@${github}`}
                            href={profiles.github}
                            avatar
                        />
                    </p>
                </div>
            </LayoutGroup>
        </section>
    );
}
