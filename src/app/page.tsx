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
import { Banner } from "@/components/website/banner";

export default function Home() {
    return (
        <div className="min-h-screen w-full selection:bg-primary-text selection:text-background">
            <Header />
            <Banner />
            <main className="mx-auto text-sm w-full max-w-[600px] space-y-12 px-4 md:px-0 pb-24 md:pb-32">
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
