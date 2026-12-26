import {
    Hero,
    Projects,
    Contact,
    Footer,
    Activity,
    Work,
} from "@/components/website";
import { FadeIn } from "@/components/website/fade-in";
import { Header } from "@/components/website/header";
import { Banner } from "@/components/website/banner";
import { HeroNotes, ProjectNotes, Sprout } from "@/components/website/margin-notes";

export default function Home() {
    return (
        <div id="about" className="mx-auto min-h-screen w-full bg-background selection:bg-primary-text selection:text-background md:max-w-frame md:bg-pane md:outline md:outline-foreground/10">
            <Header />
            <Banner />
            <main className="mx-auto text-sm w-full max-w-[600px] md:max-w-content space-y-12 px-4 md:px-0 pb-10 md:pb-14">
                <FadeIn delay={0} className="relative -mt-20 md:-mt-24">
                    <HeroNotes />
                    <Hero />
                </FadeIn>
                <FadeIn delay={0.2} className="relative">
                    <Sprout />
                    <Work />
                </FadeIn>
                <FadeIn delay={0.3} className="relative">
                    <ProjectNotes />
                    <Projects />
                </FadeIn>
                <Activity />
                <FadeIn delay={0.5}>
                    <Contact />
                </FadeIn>
            </main>
            <Footer />
        </div>
    );
}
