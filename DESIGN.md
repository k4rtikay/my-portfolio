# Kartikeya’s portfolio

The main redesign on `redesign-v2` is complete. Keep the first view quiet so the portrait, introduction and work stand out. The clouds and meadow provide the illustration and most of the ambient movement. Read [AGENTS.md](AGENTS.md) for the development and verification workflow.

## Next priorities

### 1. Performance audit

- Start with a production build. Record the device, browser, viewport, throttling and cache state so measurements can be repeated. Prioritize mobile and compare with desktop.
- Measure initial load, layout shifts and interaction latency. Inspect the network waterfall for JavaScript, fonts, artwork and project previews. Check what loads before the footer enters view.
- Profile idle frames, cloud slicing, scrolling between scenes, theme switching and opening project cards. Check whether the canvas and meadow stop doing unnecessary work offscreen, in a hidden tab and with reduced motion.
- Rank bottlenecks by measured impact. Repeat the same tests after each fix and compare results. Preserve the feel of the interactions and the static fallback when WebGL is unavailable.

### 2. SEO, responsive layout and accessibility review

- **SEO and sharing.** Review the rendered title, description, heading structure and crawlable links. Verify the canonical URL, indexing directives, favicon and social previews against the public site.
- **Responsive layout.** Check narrow phones, the 768px frame transition, wide desktops and zoomed layouts in both themes. Look for clipped controls, horizontal overflow, awkward wrapping and section headings hidden by the fixed header.
- **Accessibility.** Walk the page with a keyboard and screen reader. Check focus order, Escape and focus return, link names, touch targets, glass contrast over changing backgrounds and reduced motion. Exercise the project gallery, Activity tooltips and Connect pills. Repeat navigation with Activity unavailable.
- Document reproducible issues and retest fixes in both themes. Keep the two existing unused imports in `layout.tsx` and `accordion.tsx` on the cleanup list. Check asset references before removing unused files.

## Current design

### From sky to meadow

- The [banner](src/components/website/banner.tsx) opens on a bright blue sky with scattered, softly rounded clouds. [CloudSky](src/components/website/cloud-sky.tsx) lets the pointer cut a narrow path through the drifting clouds. Twilight shifts the palette toward purple and orange. Preserve cloud positions and scale through the theme change.
- Keep the square edges, soft bottom fade and overlapping portrait. The [banner height](src/components/website/banner.module.css) is `clamp(13rem, 10rem + 13vw, 19rem)`. The portrait overlaps by 80px on phones and 96px on desktop. Leave room for the fixed controls and normal touch scrolling.
- The [meadow](src/components/website/meadow.tsx) closes the scene at ground level. Keep the gradual fade from the page into the sky, small clouds, distant valley and gently swaying flowers. Match the banner’s daylight and twilight. Keep the closing message readable.

### Layout and motion

- **Typography.** Keep Inter, intentional sizes and weights, muted secondary text, `text-pretty`, relaxed paragraph leading, and tabular numbers. The handwritten section headings use Vibur despite the historical `--font-fraunces` name. The signature uses Tegaki. Avoid a generic type reset.
- **Color.** The Apple-inspired blue is `#007AFF` in light mode and `#0A84FF` in dark mode. Small accent text uses `#0059BD` and `#70B7FF`. Use [theme tokens](src/app/globals.css). The orange and violet experiments have been superseded.
- **Layout.** Mobile first, with 16px content gutters and an edge-to-edge banner. At 768px and above, the continuous frame is 680px with 24px gutters and a 632px content column. This supersedes the original 600px main. The pane is slightly lighter than the dotted margins. Keep the frame square, with fine borders and no heavy shadow.
- **Margins.** Leave the dotted desktop margins clear. The [original SVG doodles](src/components/website/margin-notes.tsx) are intentionally unmounted. Keep the source available if the design changes.
- **Motion.** Kartikeya likes playful motion with a purpose, modest scale changes, and a little spring. Preserve stillness between actions. Test timing by using the page. The theme switch felt slow at 360ms, while the original 260ms project reveal felt rushed.

### Navigation

The [header](src/components/website/header.tsx) uses two fixed 44px glass controls. Both share a subtle white rim, 12px blur and 95% press scale. Keep the lighter ink and 30% white tint in light mode. The sun and moon morph during the 180ms theme crossfade.

The menu button expands directly into a 204px-wide list with icons. Use color to highlight the current and hovered links at a consistent medium weight. Keep the hamburger hidden while open. Preserve Escape with focus return, outside dismissal, reduced motion and section offsets. Omit Activity when its data is unavailable.

### Content

| Section | Current direction |
| --- | --- |
| Hero | Use `public/sky-selfie.png`, 96px on phones and 112px on desktop. A soft inset top highlight and tiny lower shadow give depth without a ring. “Hi, I’m” is 24px, the animated blue signature is 30px. Preserve the existing bio. |
| Interests | A rounded dotted box hugs the 14px text. Natural wrapping avoids excessive empty space. The monochrome SVG kaomoji has pink cheeks and picks a different action every 3.5 seconds. Blink, wave, happy squint with a double bounce, and curious tilt have relative weights 35/30/20/15. |
| Work | A single linked Kosmic Play Labs card. Keep role, remote contract details, and brief marketing site and CMS description visible. No expansion needed. |
| Projects | Independent expandable cards for GitXhibit, Flow-Kit, and HueDex. Keep one-line summaries, the WIP badge, tech pills, swipeable screenshots, arrow keys, and separate demo and GitHub buttons. No internal divider. Content emerges from the trigger at roughly 85–95% scale. The preview settles more heavily than the pills and buttons. |
| Card styling | Work and Projects share generous rounding, a fine border, restrained shadow, and 20px logos with an explicit 4px radius. The theme’s 8px medium radius clipped the artwork. |
| Activity | Keep the blue GitHub graph static. Several wave and ripple timings were tried and removed. Preserve recent weeks first, edge fades, profile link, hover/tap/keyboard tooltips, hourly server refresh, and the empty-data fallback. |
| Connect | Keep the conversational layout above the meadow. The email, Twitter and GitHub pills spring open to reveal the address or handle and avatar. Preserve the icon labels and keyboard and touch access. |

Extra kaomoji reactions are optional after the audits. Keep the existing idle actions until there is a reason to change them.
