import { JsonLd } from "@/components/seo/json-ld";
import { homeSchema } from "@/lib/structured-data";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/metadata";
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
import { Writing } from "@/components/website/writing";

export const metadata = pageMetadata({ path: "/", title: homeTitle, description: homeDescription });

export default function Home() {
    return (
        <div id="about" className="mx-auto min-h-screen w-full bg-pane selection:bg-primary-text selection:text-background md:max-w-frame md:outline md:outline-foreground/10">
            <JsonLd data={homeSchema} />
            <Header />
            <Banner />
            <main className="mx-auto text-sm w-full max-w-[600px] md:max-w-content space-y-12 px-4 md:px-0 pb-10 md:pb-14">
                <FadeIn delay={0} className="relative -mt-20 md:-mt-24">
                    <Hero />
                </FadeIn>
                <FadeIn delay={0.2} className="relative">
                    <Work />
                </FadeIn>
                <FadeIn delay={0.3} className="relative">
                    <Projects />
                </FadeIn>
                <FadeIn delay={0.4}>
                    <Writing />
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
