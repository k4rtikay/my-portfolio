import { ProjectPreview } from "./project-preview";
import { ProjectActions } from "./project-actions";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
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
        description: "Turn your GitHub repositories into portfolio-ready project descriptions using Llama 3.1.",
        skills: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Groq AI", "Octokit"],
        github: "https://github.com/k4rtikay/ai-folio",
        demo: "https://gitxhibit.vercel.app/",
        image: gitxhibit1,
        imageAlt: "GitXhibit’s homepage with a GitHub username field, a Generate button and a sample portfolio.",
        icon: gitxhibitIcon,
        wip: false,
    },
    {
        name: "Flow-Kit",
        year: "2025",
        description: "An open-source React component library with accessible interactions, Motion animations, and MDX documentation.",
        skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Motion"],
        github: "https://github.com/k4rtikay/ui-library",
        demo: "https://flow-kit-beta.vercel.app/",
        image: flowkit1,
        imageAlt: "Flow-Kit’s documentation introduction with a component sidebar and cards highlighting copy-paste usage, Motion, and accessibility.",
        icon: flowKitIcon,
        wip: true,
    },
    {
        name: "HueDex",
        year: "2025",
        description: "A color palette generator that extracts colors from over 600 Pokémon sprites and lets you save your favorites.",
        skills: ["React", "Firebase", "ColorThief", "Framer Motion", "SCSS", "Vite"],
        github: "https://github.com/k4rtikay/pokedex",
        demo: "https://huedex.netlify.app/",
        image: huedex1,
        imageAlt: "Five overlapping HueDex cards pairing Pokémon sprites with their color palettes.",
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
                    <article key={project.name} className="rounded-[22px] bg-muted/60 p-1">
                        <div className="grid grid-cols-1 items-start gap-4 rounded-[18px] border bg-card p-3 shadow-xs md:grid-cols-[15rem_1fr] md:gap-5 md:pr-5">
                            <ProjectPreview name={project.name} image={project.image} imageAlt={project.imageAlt} />
                            <div className="pb-1 md:pt-1 md:pb-0">
                                <div className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
                                    <Image src={project.icon} alt="" width={20} height={20} className="size-5 rounded-[4px]" />
                                    <h3>{project.name}</h3>
                                    {project.wip && <Badge variant="secondary" className="font-mono text-[10px] tracking-wide">WIP</Badge>}
                                    <span className="ml-auto font-mono text-xs font-normal text-muted-foreground">{project.year}</span>
                                </div>
                                <p className="mt-2 text-pretty leading-[1.45] text-muted-foreground">{project.description}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between gap-3 px-2 pt-2 pb-1">
                            <p className="pl-1 font-mono text-xs tracking-tight text-muted-foreground max-[360px]:text-[11px]">
                                {project.skills.slice(0, 2).join(" · ")}
                                <span className="hidden md:inline"> · {project.skills.slice(2, 4).join(" · ")}</span>
                            </p>
                            <ProjectActions project={project} />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
