import {
    Hero,
    About,
    Projects,
    Contact,
    Footer,
    Activity,
    Work,
} from "@/components/website";
import { FadeIn } from "@/components/website/fade-in";
import { Header } from "@/components/website/header";

export default function Home() {
    return (
        <div className="min-h-screen w-full selection:bg-primary-text selection:text-background">
            <div className="absolute top-0 z-[-2] h-screen w-full bg-background bg-[radial-gradient(100%_50%_at_50%_0%,color-mix(in_srgb,var(--primary)_14%,transparent)_0,transparent_55%)]" />
            <Header />
            <main className="mx-auto text-sm w-full max-w-[600px] space-y-12 px-4 md:px-0 py-24 md:py-32 flex-1">
                <FadeIn delay={0}>
                    <div>
                        <Hero />
                        <div className="mt-8">
                            <About />
                        </div>
                    </div>
                </FadeIn>
                <FadeIn delay={0.2}>
                    <Work />
                </FadeIn>
                <FadeIn delay={0.3}>
                    <Projects />
                </FadeIn>
                <FadeIn delay={0.4}>
                    <Activity />
                </FadeIn>
                <FadeIn delay={0.5}>
                    <Contact />
                </FadeIn>
            </main>
            <Footer />
        </div>
    );
}
