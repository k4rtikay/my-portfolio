'use client';

import { useReducedMotion } from 'motion/react';
import { TegakiRenderer } from 'tegaki';
import bundle from '@/fonts/bundle/unknown/bundle';

export default function TegakiFont() {
    const reduceMotion = useReducedMotion();

    return (
        <TegakiRenderer
            as="span"
            font={bundle}
            time={reduceMotion ? '100%' : { mode: 'uncontrolled', speed: 8, loop: false }}
            // Keep the canvas ink stable and tint the finished drawing without replaying it.
            className="font-normal tracking-normal dark:brightness-150"
            style={{ fontSize: 30, color: '#1767cc' }}
        >
            Kartikeya
        </TegakiRenderer>
    );
}
