/// <reference types="react/canary" />
import { ViewTransition } from "react";

export function SharedTitle({ name, children }: { name: string; children: string }) {
    return (
        <ViewTransition name={name} default="none" share="shared-title">
            <span className="block w-fit">{children}</span>
        </ViewTransition>
    );
}
