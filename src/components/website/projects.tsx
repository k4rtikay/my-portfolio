import { ProjectRow } from "./project-row";
import { ProjectPreview } from "./project-preview";
import { ProjectActions } from "./project-actions";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Fragment } from "react";
import gitxhibit1 from "@/public/gitxhibit-1.png";
import gitxhibitIcon from "@/public/gitxhibit-icon.png";
import flowkit1 from "@/public/flowkit-1.png";
import flowKitIcon from "@/public/flow-kit-icon.png";
import huedex1 from "@/public/Huedex-ss-1.png";
import huedexIcon from "@/public/huedex-favicon-32x32.png";

const projects = [
    {
        name: "GitXhibit",
        year: "2025",
        summary: "Turn a GitHub profile into a portfolio.",
        description: "GitXhibit pulls in your repositories and uses Llama 3.1 to draft project descriptions for your portfolio.",
        skills: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Groq AI", "Octokit"],
        github: "https://github.com/k4rtikay/ai-folio",
        demo: "https://gitxhibit.vercel.app/",
        image: gitxhibit1,
        icon: gitxhibitIcon,
        wip: false,
    },
    {
        name: "Flow-Kit",
        year: "2025",
        summary: "Animated React components.",
        description: "An open-source library of accessible components with Motion animations and documentation written in MDX.",
        skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Motion"],
        github: "https://github.com/k4rtikay/ui-library",
        demo: "https://flow-kit-beta.vercel.app/",
        image: flowkit1,
        icon: flowKitIcon,
        wip: true,
    },
    {
        name: "HueDex",
        year: "2025",
        summary: "Color palettes from Pokémon sprites.",
        description: "Pick from over 600 sprites to extract a color palette. Sign in with Firebase to save your favorites.",
        skills: ["React", "Firebase", "ColorThief", "Framer Motion", "SCSS", "Vite"],
        github: "https://github.com/k4rtikay/pokedex",
        demo: "https://huedex.netlify.app/",
        image: huedex1,
        icon: huedexIcon,
        wip: false,
    },
];

export type Project = (typeof projects)[number];

export function Projects() {
    return (
        <section aria-labelledby="projects">
            <h2 id="projects" className="mb-4 font-semibold text-lg tracking-tight">
                Projects
            </h2>
            <div className="flex flex-col gap-3 md:gap-5">
                {projects.map(project => (
                    <Fragment key={project.name}>
                        <ProjectRow project={project} />
                        <article className="hidden rounded-[22px] bg-muted/60 p-1 md:block">
                            <div className="grid grid-cols-[15rem_1fr] items-start gap-5 rounded-[18px] border bg-card p-3 pr-5 shadow-xs">
                                <ProjectPreview name={project.name} image={project.image} />
                                <div className="pt-1">
                                    <h3 className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
                                        <Image src={project.icon} alt="" width={20} height={20} className="size-5 rounded-[4px]" />
                                        {project.name}
                                        {project.wip && <Badge variant="secondary" className="text-[10px] tracking-wide">WIP</Badge>}
                                        <span className="ml-auto text-xs font-normal tabular-nums text-muted-foreground">{project.year}</span>
                                    </h3>
                                    <p className="mt-2 text-pretty leading-[1.45] text-muted-foreground">{project.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between gap-3 px-2 pt-2 pb-1">
                                <p className="pl-1 text-xs text-muted-foreground">{project.skills.slice(0, 4).join(" · ")}</p>
                                <ProjectActions project={project} />
                            </div>
                        </article>
                    </Fragment>
                ))}
            </div>
        </section>
    );
}
