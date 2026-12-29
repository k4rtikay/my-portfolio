import { cn } from "@/lib/utils";
import styles from "./fade-in.module.css";

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
    return (
        <div
            className={cn(styles.entrance, className)}
            style={{ animationDelay: `${delay}s` }}
        >
            {children}
        </div>
    );
}
