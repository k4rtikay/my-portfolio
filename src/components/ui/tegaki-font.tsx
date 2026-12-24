'use client';

import { useReducedMotion } from 'motion/react';
import { TegakiRenderer } from 'tegaki';
import bundle from '@/fonts/bundle/unknown/bundle';

export default function TegakiFont() {
    const reduceMotion = useReducedMotion();

    return (
        <TegakiRenderer
            font={bundle}
            time={reduceMotion ? '100%' : { mode: 'uncontrolled', speed: 8, loop: false }}
            // Keep the canvas ink stable and tint the finished drawing without replaying it.
            className="dark:invert"
            style={{ fontSize: 36, color: '#1d1d1f' }}
        >
            Kartikeya
        </TegakiRenderer>
    );
}
