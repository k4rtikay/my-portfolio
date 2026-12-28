import { Kaomoji } from "@/components/ui/kaomoji";

export function About() {
    return (
        <section className="w-full">
            <div className="space-y-4 text-pretty text-muted-foreground leading-relaxed">
                <p>
                    <span className="text-foreground">I’m a final-year Electronics and Communication Engineering student with a background in frontend development.</span>{" "}
                    I enjoy building software that feels intuitive to use, and I’m equally curious about how it works under the hood.
                    Lately, I’ve been spending more time exploring backend engineering, distributed systems and AI.
                </p>
                <p className="flex w-fit items-center gap-3 rounded-3xl border-2 border-dotted border-foreground/20 px-4 py-3 text-sm leading-relaxed text-foreground/85">
                    <Kaomoji />
                    <span>Coding, reading, anime, basketball &amp; retro games.</span>
                </p>
            </div>
        </section>
    );
}
