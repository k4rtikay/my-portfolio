"use client";

import { ChevronDown } from "lucide-react";
import { ProjectActions } from "./project-actions";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import { useId, useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "./projects";

// Percentage offsets scale the travel with the content's rendered height.
function reveal(scale: number, y: string, mass: number, damping: number, delay: number): Variants {
    return {
        closed: { opacity: 0, scale, y, transition: { duration: 0.22, ease: "easeInOut" } },
        open: {
            opacity: 1, scale: 1, y: "0%",
            transition: {
                type: "spring", stiffness: 210, damping, mass, delay,
                opacity: { duration: 0.2, delay },
            },
        },
    };
}

const contents = reveal(0.95, "-18%", 1.4, 31, 0);
const preview = reveal(0.95, "-3%", 1.4, 31, 0.075);
const action = reveal(0.95, "-25%", 0.7, 12, 0.2);
const pill = (index: number) => reveal(0.9, "-40%", 0.7, 12, 0.055 + Math.min(index, 5) * 0.012);

export function ProjectRow({ project }: { project: Project }) {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const reduced = !!useReducedMotion();

    return (
        <article className="rounded-3xl border bg-card/70 shadow-xs transition-colors hover:border-foreground/20 md:hidden">
            <h3>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen(value => !value)}
                    className="block w-full cursor-pointer rounded-3xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-5"
                >
                    <span className="flex items-center gap-2.5">
                        <Image src={project.icon} alt="" width={20} height={20} className="size-5 rounded-[4px]" />
                        <span className="text-[15px] font-semibold tracking-tight">{project.name}</span>
                        {project.wip && (
                            <Badge className="border-primary/20 bg-primary/10 text-[10px] tracking-wide text-primary-text">WIP</Badge>
                        )}
                        <span className="ml-auto text-xs tabular-nums text-muted-foreground">{project.year}</span>
                        <motion.span
                            aria-hidden="true"
                            className={open ? "text-primary-text" : undefined}
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 250, damping: 22 }}
                        >
                            <ChevronDown size={16} />
                        </motion.span>
                    </span>
                    <span className="mt-3 block text-pretty leading-relaxed text-muted-foreground max-[360px]:text-[13px]">
                        {project.summary}
                    </span>
                </button>
            </h3>
            <div id={panelId} inert={!open}>
                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            initial={reduced ? false : "closed"}
                            animate="open"
                            exit="closed"
                            variants={{
                                open: {
                                    height: "auto",
                                    transition: reduced ? { duration: 0 } : { type: "spring", stiffness: 145, damping: 21 },
                                },
                                closed: {
                                    height: 0,
                                    transition: { duration: reduced ? 0 : 0.3, ease: "easeInOut" },
                                },
                            }}
                            className="overflow-hidden"
                        >
                            <motion.div variants={reduced ? undefined : contents} className="mx-4 origin-top pb-3 sm:mx-5">
                                <p className="text-pretty leading-relaxed">{project.description}</p>
                                <ul aria-label="Tech stack" className="mt-3 flex flex-wrap gap-1.5">
                                    {project.skills.map((skill, index) => (
                                        <motion.li key={skill} variants={reduced ? undefined : pill(index)}>
                                            <Badge variant="secondary" className="font-normal">{skill}</Badge>
                                        </motion.li>
                                    ))}
                                </ul>
                                <motion.div variants={reduced ? undefined : preview} className="mt-4 origin-top">
                                    <Image src={project.image} alt={`${project.name} preview`} sizes="(max-width: 600px) 90vw, 558px" className="w-full rounded-xl border" />
                                </motion.div>
                                <motion.div variants={reduced ? undefined : action} className="mt-3">
                                    <ProjectActions project={project} />
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </article>
    );
}
