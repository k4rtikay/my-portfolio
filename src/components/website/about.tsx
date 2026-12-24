import { Kaomoji } from "@/components/ui/kaomoji";

export function About() {
    return (
        <section className="w-full">
            <div className="space-y-4 text-pretty text-muted-foreground leading-relaxed">
                <p>
                    <span className="text-foreground">I engineer the physical web.</span> I am a frontend developer obsessed with interaction design, turning complex motion physics and raw UI concepts into seamless Next.js applications.
                </p>
                <p className="flex w-fit items-center gap-3 rounded-3xl border-2 border-dotted border-foreground/20 px-4 py-3 text-sm leading-relaxed text-foreground/85">
                    <Kaomoji />
                    <span>Coding, reading, anime, basketball &amp; retro games.</span>
                </p>
            </div>
        </section>
    );
}
