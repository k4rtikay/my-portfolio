import { Kaomoji } from "@/components/ui/kaomoji";

export function About() {
    return (
        <section className="w-full">
            <div className="space-y-3 text-pretty text-muted-foreground leading-relaxed">
                <p>
                    <span className="text-foreground">I’m a final-year Electronics and Communication Engineering student with a background in frontend development.</span>{" "}
                    I enjoy building software that feels intuitive to use, and I’m equally curious about how it works under the hood.
                    Lately, I’ve been spending more time exploring backend engineering, distributed systems and AI.
                </p>
                <p className="text-right font-mono text-xs leading-snug font-semibold tracking-tight text-balance">
                    Books · Anime · Hoops · <span className="whitespace-nowrap">Retro games<Kaomoji /></span>
                </p>
            </div>
        </section>
    );
}
