import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import kosmicPlayLabsIcon from "@/public/kosmic-play-labs-icon.png";

export function Work() {
    return (
        <section aria-labelledby="work">
            <h2 id="work" className="mb-4 font-[family-name:var(--font-fraunces)] text-lg tracking-wider">
                Work
            </h2>
            <a
                href="https://www.kosmicplaylabs.site"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-3xl border bg-card/70 p-4 shadow-xs transition-colors hover:border-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-5"
            >
                <div className="flex items-center gap-2.5">
                    <Image src={kosmicPlayLabsIcon} alt="" width={20} height={20} className="size-5 rounded-[4px]" />
                    <h3 className="text-[15px] font-semibold tracking-tight">Kosmic Play Labs</h3>
                    <span className="ml-auto flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
                        2026
                        <ArrowUpRight aria-hidden="true" className="size-4 group-hover:text-primary-text" />
                    </span>
                </div>
                <p className="mt-3 text-[13px] font-medium">
                    Frontend Developer <span className="font-normal text-muted-foreground">· Contract · Remote</span>
                </p>
                <p className="mt-1 text-pretty leading-relaxed text-muted-foreground max-[360px]:text-[13px]">
                    Built a marketing site and set up a CMS for an indie mobile game studio.
                </p>
            </a>
        </section>
    );
}
