"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "./projects";

export function ProjectPreview({ name, image, imageAlt }: Pick<Project, "name" | "image" | "imageAlt">) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [expanded, setExpanded] = useState(false);

    return (
        <>
            <button
                type="button"
                aria-label={`Enlarge ${name} preview`}
                aria-haspopup="dialog"
                className="relative w-full aspect-[16/10] cursor-zoom-in overflow-hidden rounded-xl border focus-visible:outline-offset-4 focus-visible:outline-ring"
                onClick={() => {
                    setExpanded(true);
                    dialog.current?.showModal();
                }}
            >
                <Image src={image} alt="" fill sizes="(min-width: 768px) 240px, (min-width: 600px) 534px, calc(100vw - 66px)" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-[1.03]" />
            </button>
            <dialog
                ref={dialog}
                aria-label={`${name} preview`}
                className="m-auto w-[90vw] max-w-6xl overflow-hidden rounded-2xl bg-card shadow-xl backdrop:bg-foreground/30 backdrop:backdrop-blur-md"
                onClose={() => setExpanded(false)}
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                {expanded && <Image src={image} alt={imageAlt} sizes="(max-width: 1280px) 90vw, 1152px" className="max-h-[85dvh] w-full object-contain" />}
                <button type="button" aria-label="Close preview" className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-card/90 shadow-sm backdrop-blur-md hover:bg-card" onClick={() => dialog.current?.close()}>
                    <X size={16} />
                </button>
            </dialog>
        </>
    );
}
