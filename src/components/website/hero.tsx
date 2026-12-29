import Image from "next/image";
import selfie from "../../../public/sky-selfie.png";
import { About } from "./about";

export function Hero() {
    return (
        <section aria-labelledby="intro">
            <div className="relative size-24 rounded-full shadow-xs after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_2px_3px_-1px_var(--glass-highlight)] md:size-28">
                <Image
                    src={selfie}
                    alt="Kartikeya"
                    preload
                    placeholder="blur"
                    sizes="(min-width: 768px) 112px, 96px"
                    className="size-full rounded-full object-cover object-[50%_44%]"
                />
            </div>
            <h1 id="intro" aria-label="Hi, I’m Kartikeya" className="mt-3 mb-2 flex items-center gap-2 text-2xl font-semibold tracking-tight">
                Hi, I’m
                <span className="text-primary-text">Kartikeya</span>
            </h1>
            <About />
        </section>
    );
}
