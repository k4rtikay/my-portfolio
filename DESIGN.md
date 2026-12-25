# Kartikeya’s portfolio

## Start here

The redesign lives on `redesign-v2`. Read [AGENTS.md](AGENTS.md) for engineering conventions. The last implementation checkpoint before this handoff is `d4c74b2`. Check the current branch and working tree before continuing.

**Explore the banner visually with Kartikeya before writing scene code.** The site currently has a blue gradient placeholder. No final environment, artwork, renderer, or sprite set has been chosen. Start the dev server, look at the banner in context, then discuss a few compositions. Work one section at a time and let Kartikeya review each pass before committing it.

The clearest example of the desired interaction came from Kartikeya. A visitor taps a sleeping dog. It lifts its head, looks around, then goes back to sleep. The page feels alive even if nobody discovers that interaction.

## Banner brief

### What matters most

- Aim for a quiet, nostalgic scene with a little of the warmth of a slice-of-life anime. It should be pleasant to watch while reading the portfolio.
- Keep interaction sparse, optional, and local to objects in the scene. A single good reaction is enough for the first prototype. The dog is the strongest candidate if we choose the suburb.
- Preserve the portrait, introduction, readable controls, and normal scrolling. A visitor should never need to learn controls or play through anything.
- The initial phone mock showed sunlit leaves against blue sky. It established the atmosphere, soft fade, overlapping portrait, and floating controls. Kartikeya wanted a different banner, so the foliage is only a reference.

### Art direction still to choose

Kartikeya suggested a 32-bit or 64-bit aesthetic and asked about WebGL. Those are visual references. The leading idea is detailed, colorful, 32-bit-inspired pixel art with crisp silhouettes, layered depth, soft atmospheric lighting, and restrained animation. A low-poly scene with pixelated textures and retro lighting is the 64-bit-inspired alternative. Earlier ideas ranged from a passive illustration to a playable world. The preference that emerged was a mostly stationary scene with a few tiny discoveries.

| Scene | Composition and possible moments |
| --- | --- |
| **Japanese suburban street** | Leading candidate. A quiet summer afternoon, blue sky, drifting clouds, power lines, tiled roofs, distant buildings, leafy shade, a vending machine, and a sleeping Shiba Inu. |
| Suburban rooftop | Antennas, water tanks, laundry stirring in a breeze, a distant skyline, a cat on a ledge, and an occasional airplane contrail. |
| Countryside railway | Puffy clouds, mountains, sunlit green hills, utility poles, distant birds, and an occasional passing train. |
| Floating island | A grassy island above the clouds, a little cottage with chimney smoke, a tree shedding leaves, and a tiny figure fishing over the edge. |

For the first concept review, show the suburb alongside one or two alternatives. Start with a still daytime composition at phone width and show how it extends to desktop. Overlay the actual avatar, buttons, and fade. Check whether the dog is recognizable at that size before investing in sprite animation. Choose the setting and crop first, then develop its night version.

### The same place at two times of day

| Day | Night |
| --- | --- |
| Saturated blue sky, sunlit leaves, warm roofs, soft clouds and moving shadows | Deep indigo sky, a crescent moon, stars, warm windows, streetlights, and a glow on the pavement beneath the vending machine |
| Birds, a butterfly, and a gentle breeze | Fireflies near the bushes and perhaps a rare shooting star |

Keep landmarks and the sleeping dog in the same positions across themes. Let the existing theme toggle change the atmosphere. Earlier ideas included dusk, moonlit foliage, and small seasonal variations. Save those for later. Avoid stacking every effect into one scene.

### Motion and interaction ideas

The working proposal is a fixed camera. Mouse parallax and scroll-driven foreground movement were explored, but the latest direction favors a calm view. No persistent prompts, glowing hotspots, or instructions. A subtle cursor change is enough for pointer users. Give interactive objects a deliberate tap target, a keyboard equivalent, and a visible focus state.

| Object | At rest | On tap or click |
| --- | --- | --- |
| Dog | Asleep in the shade, barely breathing | Raises its head, looks left and right, settles back down |
| Birds | Perched on a power line | Fly off and eventually return |
| Vending machine | A softly lit display | A single can drops into the tray |
| Wind chime | Occasional movement in the breeze | Swings a little more vigorously |
| Butterfly | Hovers near flowers | Moves to another flower |

Treat this table as a menu. Start with the dog and consider two or three interactive objects at most. Other ideas included a cat stretching, tapping the sky to scatter birds, a tiny passing paper airplane, and hidden surprises. None are required. Leave enough quiet time for visitors to read.

Try 6–8 FPS for character poses and 8–12 FPS for foliage or other small environmental loops. Clouds should move almost imperceptibly. These are starting points for the artwork, independent of UI animation timing. Preserve a finished still scene for reduced motion.

### Fit the real banner

See [Banner](src/components/website/banner.tsx), [banner styles](src/components/website/banner.module.css), [Header](src/components/website/header.tsx), and [page composition](src/app/page.tsx).

- The banner is full-width on phones and fills the rectangular 680px desktop frame. Its current height is `clamp(13rem, 10rem + 13vw, 19rem)`, about 209px at 375px wide and 304px on a wide desktop. Preserve square edges and the bottom fade. The old horizontal fade produced an unwanted oval.
- Keep the top corners quiet beneath the two 44px glass controls and the fixed 80px progressive blur. The portrait overlaps the lower left by 80px on mobile and 96px on desktop. Keep important details out of both regions.
- The existing mask stays opaque through 30% of the height, is 80% opaque at 52%, and nearly disappears at 90%. The lower 60% also has progressive blur. Try the dog in the middle-right, opposite the portrait, on a visible patch of ground. Test the mask against the art and adjust it if it hides the subject. Avoid stretching pixel art to fit both crops.
- The current banner is decorative. Its wrapper has `aria-hidden` and `pointer-events: none`. Keep decorative layers noninteractive and put any real controls outside that hidden subtree. Keep the fixed header above them, allow vertical touch scrolling, and align hit areas with the rendered crop.

### Rendering options

Decide on the simplest renderer after the art direction is clear. The repository already includes Three.js, React Three Fiber, and postprocessing packages. No additional graphics dependency has been chosen.

- **Canvas 2D** is a good first option for a fixed camera, layered sprites, and simple hit testing.
- **WebGL / React Three Fiber** is worth exploring for a 2.5D orthographic scene with textured planes, custom GLSL wind or lighting, or a low-poly alternative. A shader or postprocessing pass should have a specific visual purpose.
- A possible layer order is sky, sun or moon and stars, clouds, mountains or skyline, buildings and trees, foreground plants, then characters and small particles. Build separable layers only where something needs to move or change with the theme.
- Render at a deliberately low internal resolution, use nearest-neighbor scaling for crisp pixels, and check mobile and high-density screens. Keep the banner’s layout stable while loading. Pause rendering offscreen, respect reduced motion, and retain a lightweight fallback if the renderer is unavailable.
- Test the day/night transition with the existing 180ms page crossfade. Check phone crops, the desktop frame, touch, keyboard, and idle performance before adding more reactions.

### The footer belongs to the same scene

**Wait until the banner is chosen before redesigning Connect and the footer.** The concept is one illustrated world seen at two heights. The banner might show sky, rooftops, and trees while the footer reveals the street or garden below. Repeat recognizable landmarks, palette, weather, and day/night lighting. If the dog is already at street level in the banner, show a nearby continuation of that street in the footer.

## Design language already in place

The homepage should read as a developer portfolio first, with the personality of a well-loved illustrated sketchbook. Use the rough balance of 80% clean design and 20% playful details. The original AI mock was directional. Preserve the details Kartikeya has refined in the browser.

- **Typography.** Keep Inter, intentional sizes and weights, muted secondary text, `text-pretty`, relaxed paragraph leading, and tabular numbers. The handwritten section headings use Vibur despite the historical `--font-fraunces` name. The signature uses Tegaki. Avoid a generic type reset.
- **Color.** The Apple-inspired blue is `#007AFF` in light mode and `#0A84FF` in dark mode. Small accent text uses `#0059BD` and `#70B7FF`. Use [theme tokens](src/app/globals.css). The orange and violet experiments have been superseded.
- **Layout.** Mobile first, with 16px content gutters and an edge-to-edge banner. At 768px and above, the continuous frame is 680px with 24px gutters and a 632px content column. This supersedes the original 600px main. The pane is slightly lighter than the dotted margins. Keep the frame square, with fine borders and no heavy shadow.
- **Margins.** At 1024px and above, [blue SVG doodles](src/components/website/margin-notes.tsx) interact with the border. A snake coils around the banner edge, a sprout climbs beside Work, and a cat peeks around Activity. Keep the handwritten “that’s me!” and “take a peek” notes aligned with their subjects. The doodles are static and decorative.
- **Motion.** Kartikeya likes playful motion with a purpose, modest scale changes, and a little spring. Preserve stillness between actions. Test timing by using the page. The theme switch felt slow at 360ms, while the original 260ms project reveal felt rushed.

## Section decisions and things to preserve

| Section | Current direction |
| --- | --- |
| Header | Glass menu and theme buttons align to the content edges inside the frame. The menu is intentionally inactive. Motion morphs the sun and moon while the whole page crossfades over 180ms. Preserve theme persistence and reduced motion. |
| Hero | Use `public/sky-selfie.png`, 96px on phones and 112px on desktop. A soft inset top highlight and tiny lower shadow give depth without a ring. “Hi, I’m” is 24px, the animated blue signature is 30px. Preserve the existing bio. |
| Interests | A rounded dotted box hugs the 14px text. Natural wrapping avoids excessive empty space. The monochrome SVG kaomoji has pink cheeks and picks a different action every 3.5 seconds. Blink, wave, happy squint with a double bounce, and curious tilt have relative weights 35/30/20/15. |
| Work | A single linked Kosmic Play Labs card. Keep role, remote contract details, and brief marketing site and CMS description visible. No expansion needed. |
| Projects | Independent expandable cards for GitXhibit, Flow-Kit, and HueDex. Keep one-line summaries, the WIP badge, tech pills, swipeable screenshots, arrow keys, and separate demo and GitHub buttons. No internal divider. Content emerges from the trigger at roughly 85–95% scale. The preview settles more heavily than the pills and buttons. |
| Card styling | Work and Projects share generous rounding, a fine border, restrained shadow, and 20px logos with an explicit 4px radius. The theme’s 8px medium radius clipped the artwork. |
| Activity | Keep the blue GitHub graph static. Several wave and ripple timings were tried and removed. Preserve recent weeks first, edge fades, profile link, hover/tap/keyboard tooltips, hourly server refresh, and the empty-data fallback. |
| Connect | Preserve the original conversational email, Twitter, and GitHub hover swaps for now. The bento grid was rejected. Later, integrate contact links into the illustrated footer. Explore anchored icons and gently resizing inline pills with touch and keyboard access. |

## After the banner

1. Design Connect and the footer together once the scene is established.
2. Give the menu real navigation. Check anchor offsets against the fixed header.
3. Revisit the kaomoji if the page still has room for more personality. The separate Now cards were tried and removed. A Spotify state with headphones, a sleepy late-night face, a curious hover, or a little message on tap are optional ideas. There is no live Spotify integration.
4. Finish with responsive spacing, accessibility, performance, and interaction polish. Review changes in both themes before committing. Keep Git pushes separate from local commits unless requested.
