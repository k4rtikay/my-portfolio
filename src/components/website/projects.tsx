import { ProjectRow } from "./project-row";
import gitxhibit3 from "@/public/gitxhibit-3.png";
import gitxhibit2 from "@/public/gitxhibit-2.png";
import gitxhibit1 from "@/public/gitxhibit-1.png";
import gitxhibitIcon from "@/public/gitxhibit-icon.png";
import flowkit3 from "@/public/flowkit-3.png";
import flowkit2 from "@/public/flowkit-2.png";
import flowkit1 from "@/public/flowkit-1.png";
import flowKitIcon from "@/public/flow-kit-icon.png";
import huedex3 from "@/public/Huedex-ss-3.png";
import huedex2 from "@/public/Huedex-ss-2.png";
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
        images: [gitxhibit1, gitxhibit2, gitxhibit3],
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
        images: [flowkit1, flowkit2, flowkit3],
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
        images: [huedex1, huedex2, huedex3],
        icon: huedexIcon,
        wip: false,
    },
];

export type Project = (typeof projects)[number];

export function Projects() {
    return (
        <section aria-labelledby="projects">
            <h2 id="projects" className="mb-4 font-[family-name:var(--font-fraunces)] text-lg tracking-wider">
                Projects
            </h2>
            <div className="space-y-3">
                {projects.map(project => (
                    <ProjectRow key={project.name} project={project} />
                ))}
            </div>
        </section>
    );
}
