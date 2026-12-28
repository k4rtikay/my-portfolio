'use client';
import { cn } from '@/lib/utils';
import { Activity, BriefcaseBusiness, ChevronLeft, FolderOpen, Mail, PenLine, UserRound } from 'lucide-react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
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

const glassSurface = cn(
  'pointer-events-auto bg-white/30 text-black/75 dark:bg-white/10 dark:text-white',
  'inset-ring inset-ring-white/45 dark:inset-ring-white/15',
  'shadow-[0_3px_14px_#10274714] backdrop-blur-md backdrop-saturate-150 dark:shadow-[0_3px_14px_#0003]',
  'dark:[&_svg]:drop-shadow-[0_1px_2px_#0f172ab3]'
);
const glassHover = 'hover:bg-white/40 dark:hover:bg-white/15';
const rowHeight = 38;

const sections = [
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'work', label: 'Work', icon: BriefcaseBusiness },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'writing', label: 'Writing', icon: PenLine },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'contact', label: 'Connect', icon: Mail },
];

const spring = { type: 'spring', stiffness: 340, damping: 24, mass: 0.85 } as const;

function watchMotion(onChange: () => void) {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function Navigation() {
  const panel = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [links, setLinks] = useState(sections);
  const [current, setCurrent] = useState('about');
  const reduced = useSyncExternalStore(watchMotion,
    () => matchMedia('(prefers-reduced-motion: reduce)').matches, () => true);
  const transition = reduced ? { duration: 0 } : spring;

  function toggle() {
    if (open) return setOpen(false);

    // Activity can be absent. Take a snapshot on open since scrolling dismisses the panel.
    const positions = sections.flatMap(section => {
      const target = document.getElementById(section.id);
      return target ? [{ section, top: target.getBoundingClientRect().top }] : [];
    });
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    // Several links can land at the same maximum scroll position.
    const active = atBottom
      ? positions.find(({ section, top }) => location.hash === '#' + section.id && top >= 80) ?? positions.at(-1)
      : positions.filter(({ top }) => top <= 110).at(-1);
    setLinks(positions.map(({ section }) => section));
    setCurrent(active?.section.id ?? 'about');
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    const events = new AbortController();
    const options = { signal: events.signal };
    function dismissOutside(event: Event) {
      if (!panel.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismissOutside, options);
    document.addEventListener('focusin', dismissOutside, options);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    }, options);
    window.addEventListener('scroll', () => setOpen(false), options);
    return () => events.abort();
  }, [open]);

  return (
    <div className="relative size-11">
      <motion.nav
        ref={panel}
        aria-label="Page sections"
        initial={false}
        animate={{ width: open ? 204 : 44, height: open ? 16 + links.length * rowHeight : 44 }}
        transition={transition}
        className={cn(glassSurface,
          'absolute top-0 left-0 flex max-h-[calc(100dvh-2.5rem)] max-w-[calc(100vw-6rem)] flex-col overflow-hidden rounded-[22px] motion-safe:transition',
          !open && [glassHover, 'motion-safe:active:scale-95']
        )}
      >
        <button
          ref={trigger}
          type="button"
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open}
          aria-controls="section-links"
          onClick={toggle}
          className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
        >
          <motion.svg
            aria-hidden="true" className="absolute top-3 left-3" width="20" height="20"
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            initial={false}
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: reduced ? 0 : 0.08, delay: reduced || open ? 0 : 0.12 }}
          >
            <path d="M3 5H21 M3 12H21 M3 19H21" />
          </motion.svg>
        </button>
        <div id="section-links" inert={!open} className="relative m-2 min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:none]">
          {links.map(({ id, label, icon: Icon }, i) => (
            <motion.a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
              initial={false}
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : -8 }}
              transition={reduced ? { duration: 0 } : open ? { ...spring, delay: 0.045 + i * 0.032 } : { duration: 0.09 }}
              className={cn(
                'flex items-center gap-2.5 rounded-xl px-3 text-sm font-medium whitespace-nowrap',
                'dark:[text-shadow:0_1px_3px_#0f172acc,0_0_2px_#0f172a99]',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                'text-black/70 hover:text-black/95 focus-visible:text-black/95 aria-[current=location]:text-black/95',
                'dark:text-white/80 dark:hover:text-white dark:focus-visible:text-white dark:aria-[current=location]:text-white',
                'motion-safe:transition-colors'
              )}
              style={{ height: rowHeight }}
            >
              <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
              {label}
            </motion.a>
          ))}
        </div>
      </motion.nav>
    </div>
  );
}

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
      className={cn(glassSurface, glassHover, 'grid size-11 cursor-pointer place-items-center rounded-full motion-safe:transition motion-safe:active:scale-95',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring')}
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

export function Header({ back, children }: { back?: { href: string; label: string }; children?: React.ReactNode }) {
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
        {back ? (
          <Link href={back.href} aria-label={`Back to ${back.label}`} className={cn(glassSurface, glassHover, 'grid size-11 place-items-center rounded-full motion-safe:transition motion-safe:active:scale-95')}>
            <ChevronLeft size={22} aria-hidden="true" />
          </Link>
        ) : children ?? <Navigation />}
        <ThemeToggle />
      </div>
    </header>
  );
}
