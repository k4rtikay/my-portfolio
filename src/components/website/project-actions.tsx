import { Github, Globe } from "lucide-react";
import type { Project } from "./projects";
import styles from "./project-actions.module.css";

const control = `${styles.control} inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition motion-safe:duration-150 motion-safe:active:scale-95`;

export function ProjectActions({ project }: { project: Project }) {
    return (
        <div className="flex shrink-0 items-center gap-2">
            <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Website for ${project.name}`}
                className={`${control} h-8 gap-1.5 bg-primary px-2.5 text-[11.5px] font-medium text-primary-foreground hover:brightness-105`}
            >
                <Globe size={14} strokeWidth={1.75} aria-hidden="true" />
                Website
            </a>
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub`}
                className={`${control} ${styles.secondary} size-8 bg-card text-foreground hover:bg-accent`}
            >
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
        </div>
    );
}
