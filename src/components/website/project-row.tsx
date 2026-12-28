"use client";

import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "./projects";

const linkButton = "inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium whitespace-nowrap shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-3 sm:text-[13px]";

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

function Screenshots({ project, reduced }: { project: Project; reduced: boolean }) {
    const track = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const count = project.images.length;

    function goTo(next: number) {
        const strip = track.current;
        if (strip) strip.scrollTo({ left: next * strip.clientWidth });
    }

    return (
        <motion.div variants={reduced ? undefined : preview} role="group" aria-label={`${project.name} screenshots`} className="mt-4 origin-top">
            <div
                ref={track}
                tabIndex={0}
                role="group"
                aria-label="Screenshots"
                className="flex snap-x snap-mandatory overflow-x-auto rounded-xl border [scrollbar-width:none] focus-visible:outline-ring motion-safe:scroll-smooth"
                onScroll={({ currentTarget }) => {
                    setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
                }}
                onKeyDown={event => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    goTo(index + (event.key === "ArrowRight" ? 1 : -1));
                }}
            >
                {project.images.map((image, i) => (
                    <Image
                        key={image.src}
                        src={image}
                        alt={`${project.name} screenshot ${i + 1} of ${count}`}
                        sizes="(max-width: 600px) 90vw, (min-width: 768px) 590px, 558px"
                        className="aspect-[2/1] w-full shrink-0 snap-center object-contain"
                    />
                ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-y-2">
                <div className="flex gap-2">
                    <motion.a variants={reduced ? undefined : action} href={project.demo} target="_blank" rel="noopener noreferrer" className={`${linkButton} border-transparent bg-primary text-primary-foreground hover:bg-primary/85`}>
                        Live demo <ArrowUpRight className="max-[360px]:hidden" size={15} aria-hidden="true" />
                    </motion.a>
                    <motion.a variants={reduced ? undefined : action} href={project.github} target="_blank" rel="noopener noreferrer" className={`${linkButton} bg-card hover:bg-muted`}>
                        <Github className="max-[360px]:hidden" size={14} aria-hidden="true" /> GitHub
                    </motion.a>
                </div>
                <motion.div variants={reduced ? undefined : action} className="-mr-2 ml-auto flex items-center">
                    <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-muted disabled:cursor-default disabled:opacity-30" aria-label="Previous screenshot" disabled={index === 0} onClick={() => goTo(index - 1)}>
                        <ChevronLeft size={16} />
                    </button>
                    <span aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{index + 1} / {count}</span>
                    <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-muted disabled:cursor-default disabled:opacity-30" aria-label="Next screenshot" disabled={index === count - 1} onClick={() => goTo(index + 1)}>
                        <ChevronRight size={16} />
                    </button>
                </motion.div>
            </div>
        </motion.div>
    );
}

export function ProjectRow({ project }: { project: Project }) {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const reduced = !!useReducedMotion();

    return (
        <article className="rounded-3xl border bg-card/70 shadow-xs transition-colors hover:border-foreground/20">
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
                                <Screenshots project={project} reduced={reduced} />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </article>
    );
}
