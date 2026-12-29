import Image from "next/image";
import kosmicPlayLabsIcon from "@/public/kosmic-play-labs-icon.png";

export function Work() {
    return (
        <section aria-labelledby="work">
            <h2 id="work" className="mb-4 font-semibold text-lg tracking-tight">
                Work
            </h2>
            <a
                href="https://www.kosmicplaylabs.site"
                target="_blank"
                rel="noopener noreferrer"
                className="grid grid-cols-[auto_1fr] items-center gap-x-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
                <Image src={kosmicPlayLabsIcon} alt="" width={20} height={20} className="size-5 rounded-[4px]" />
                <div className="flex items-center gap-2">
                    <h3 className="text-[15px] font-semibold tracking-tight">Kosmic Play Labs</h3>
                    <span className="ml-auto font-mono text-xs tracking-tight text-muted-foreground">2026</span>
                </div>
                <p className="col-start-2 mt-1 text-[13px] font-medium">
                    Frontend Developer <span className="font-normal text-muted-foreground">· Contract · Remote</span>
                </p>
                <p className="col-start-2 mt-1.5 text-pretty leading-relaxed text-muted-foreground max-[360px]:text-[13px]">
                    Built a marketing site and set up a CMS for an indie mobile game studio.
                </p>
            </a>
        </section>
    );
}
