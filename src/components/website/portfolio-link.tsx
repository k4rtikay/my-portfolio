"use client";

import Image from "next/image";
import Link from "next/link";
import { Tooltip } from "radix-ui";
import selfie from "@/public/sky-selfie.png";

export function PortfolioLink() {
    return (
        <Tooltip.Provider delayDuration={250}>
            <Tooltip.Root>
                <Tooltip.Trigger asChild>
                    <Link
                        href="/"
                        aria-label="Go to portfolio"
                        className="pointer-events-auto size-11 rounded-full shadow-xs ring-1 ring-(--glass-rim) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-transform motion-safe:active:scale-95"
                    >
                        <Image src={selfie} alt="" sizes="44px" className="size-full rounded-full object-cover object-[50%_44%]" />
                    </Link>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                    <Tooltip.Content side="bottom" align="start" sideOffset={8} className="z-70 rounded-lg bg-foreground px-2.5 py-1.5 text-xs text-background shadow-sm">
                        Go to portfolio
                    </Tooltip.Content>
                </Tooltip.Portal>
            </Tooltip.Root>
        </Tooltip.Provider>
    );
}
