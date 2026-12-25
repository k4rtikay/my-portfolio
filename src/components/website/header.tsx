'use client';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion, type HTMLMotionProps, motion } from 'motion/react';

export const GRADIENT_ANGLES = {
  top: 0,
  right: 90,
  bottom: 180,
  left: 270,
};

export type ProgressiveBlurProps = {
  direction?: keyof typeof GRADIENT_ANGLES;
  blurLayers?: number;
  className?: string;
  blurIntensity?: number;
} & HTMLMotionProps<'div'>;

export function ProgressiveBlur({
  direction = 'bottom',
  blurLayers = 8,
  className,
  blurIntensity = 0.25,
  ...props
}: ProgressiveBlurProps) {
  const layers = Math.max(blurLayers, 2);
  const segmentSize = 1 / (blurLayers + 1);

  return (
    <div className={cn('relative', className)}>
      {Array.from({ length: layers }).map((_, index) => {
        const angle = GRADIENT_ANGLES[direction];
        const gradientStops = [
          index * segmentSize,
          (index + 1) * segmentSize,
          (index + 2) * segmentSize,
          (index + 3) * segmentSize,
        ].map(
          (pos, posIndex) =>
            `rgba(255, 255, 255, ${posIndex === 1 || posIndex === 2 ? 1 : 0}) ${pos * 100}%`
        );

        const gradient = `linear-gradient(${angle}deg, ${gradientStops.join(
          ', '
        )})`;

        return (
          <motion.div
            key={index}
            className='pointer-events-none absolute inset-0 rounded-[inherit]'
            style={{
              maskImage: gradient,
              WebkitMaskImage: gradient,
              backdropFilter: `blur(${index * blurIntensity}px)`,
              WebkitBackdropFilter: `blur(${index * blurIntensity}px)`,
            }}
            {...props}
          />
        );
      })}
    </div>
  );
}

const glassButton = cn(
  'pointer-events-auto grid size-11 place-items-center rounded-full border text-foreground',
  'border-white/80 bg-white/35 shadow-[0_3px_14px_#10274714,inset_0_1px_1px_#ffffff70]',
  'backdrop-blur-xl backdrop-saturate-150 dark:border-white/20 dark:bg-white/10',
  'dark:shadow-[0_3px_14px_#0003,inset_0_1px_1px_#ffffff20]',
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'
);

// Matching cubic segments let Motion interpolate the silhouette directly.
const moon = 'M10 3 C8 10 14 16 21 14 C20 18 16 21 12 21 C7 21 3 17 3 12 C3 8 6 4 10 3 Z';
const sun = 'M12 7 C14.76 7 17 9.24 17 12 C17 14.76 14.76 17 12 17 C9.24 17 7 14.76 7 12 C7 9.24 9.24 7 12 7 Z';

const emptySubscribe = () => () => {};
const themeDuration = 180;

function ThemeToggle() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : themeDuration / 1000, ease: 'easeInOut' as const };

  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    if (reduceMotion || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    // Capture the whole page together, including canvas ink and SVG fills.
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
  }

  // The saved theme is only available in the browser.
  if (!mounted) return <span className="size-11" aria-hidden="true" />;

  return (
    <button
      type="button"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={cn(glassButton, 'cursor-pointer hover:bg-white/55 dark:hover:bg-white/15 motion-safe:transition motion-safe:active:scale-95')}
    >
      <svg aria-hidden="true" className="[view-transition-name:theme-icon]" width="22" height="22" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <motion.path initial={false} animate={{ d: dark ? sun : moon }} transition={transition} />
        <motion.g
          initial={false}
          animate={{ opacity: dark ? 1 : 0, rotate: dark ? 0 : -45, scale: dark ? 1 : 0.55 }}
          transition={transition}
          style={{ transformOrigin: '12px 12px' }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M12 2v2" transform={`rotate(${i * 45} 12 12)`} />
          ))}
        </motion.g>
      </svg>
    </button>
  );
}

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-60 h-20">
      <ProgressiveBlur
        direction="top"
        blurLayers={15}
        blurIntensity={0.3}
        className="absolute inset-0 z-0 mx-auto md:max-w-frame"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex justify-between px-4 pt-4 sm:px-6 md:max-w-content md:px-0 lg:pt-5">
        <button type="button" className={glassButton} aria-label="Menu" disabled>
          <Menu size={20} aria-hidden="true" />
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
