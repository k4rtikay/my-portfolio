"use client";

import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "./projects";

function Screenshots({ project }: { project: Project }) {
    const track = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const count = project.images.length;

    function goTo(next: number) {
        const strip = track.current;
        if (strip) strip.scrollTo({ left: next * strip.clientWidth });
    }

    return (
        <div role="group" aria-label={`${project.name} screenshots`} className="mt-4">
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
                        sizes="(max-width: 600px) 90vw, 558px"
                        className="aspect-[2/1] w-full shrink-0 snap-center object-contain"
                    />
                ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
                <div className="flex gap-4 text-[13px] font-medium">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary-text hover:underline">
                        Live demo <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">
                        <Github size={14} aria-hidden="true" /> GitHub
                    </a>
                </div>
                <div className="-mr-2 flex items-center">
                    <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-muted disabled:cursor-default disabled:opacity-30" aria-label="Previous screenshot" disabled={index === 0} onClick={() => goTo(index - 1)}>
                        <ChevronLeft size={16} />
                    </button>
                    <span aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{index + 1} / {count}</span>
                    <button type="button" className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-muted disabled:cursor-default disabled:opacity-30" aria-label="Next screenshot" disabled={index === count - 1} onClick={() => goTo(index + 1)}>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ProjectRow({ project }: { project: Project }) {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const reduced = useReducedMotion();
    const transition = { duration: reduced ? 0 : 0.24, ease: "easeInOut" as const };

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
                        <motion.span aria-hidden="true" animate={{ rotate: open ? 180 : 0 }} transition={transition}>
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
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={transition}
                            className="overflow-hidden"
                        >
                            <div className="mx-4 border-t pt-4 pb-3 sm:mx-5">
                                <p className="text-pretty leading-relaxed">{project.description}</p>
                                <ul aria-label="Tech stack" className="mt-3 flex flex-wrap gap-1.5">
                                    {project.skills.map(skill => (
                                        <li key={skill}><Badge variant="secondary" className="font-normal">{skill}</Badge></li>
                                    ))}
                                </ul>
                                <Screenshots project={project} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </article>
    );
}
