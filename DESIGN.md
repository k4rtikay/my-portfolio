# Kartikeya’s portfolio

The redesign, performance and accessibility audits, and SEO priorities 1–4 are complete. Read [AGENTS.md](AGENTS.md) for development and verification instructions.

## Release checklist

- On the preview deployment, check the homepage, Writing and a post in both themes. Test the 768px frame transition, keyboard focus, reduced motion and the empty Activity fallback.
- After deployment to `https://kmisra.dev`, verify HTTPS and host redirects, canonical URLs, the favicon, robots.txt and sitemap.xml. Confirm that social crawlers can fetch each preview.
- Verify the domain in Google Search Console, submit the sitemap and inspect indexing. Validate article structured data and social cards. Run a production Lighthouse SEO audit and monitor Core Web Vitals as field data becomes available.

## Publishing and discovery

- Keep the public name **Kartikeya** and title **Software Engineer**. Preserve the personal, technically curious voice. Keep unreleased work private.
- Add published articles to [the post collection](src/content/blog/index.ts) with a unique slug, title, description, publication date and TSX component. Put the newest first. The collection drives the listings, article routes, sitemap, metadata and previews. RSS is deferred.
- [Page metadata](src/lib/metadata.ts) sets canonical URLs and Open Graph and X cards. [Structured data](src/lib/structured-data.ts) links the homepage Person and WebSite to each BlogPosting. Omit the portrait from Person and keep the GitHub and X profiles in [site.ts](src/lib/site.ts).
- [Social previews](src/lib/social-image.ts) render 1200 × 630 PNGs at build time. Use the banner clouds, white Inter text, fine framing lines and dotted margins. Keep the portrait out of the cards. Check long titles and thumbnail legibility.

## Current design

### From sky to meadow

- The [banner](src/components/website/banner.tsx) opens on a bright blue sky with scattered, softly rounded clouds. [CloudSky](src/components/website/cloud-sky.tsx) lets the pointer cut a narrow path through the drifting clouds. Twilight shifts the palette toward purple and orange. Preserve cloud positions and scale through the theme change.
- Keep the square edges, soft bottom fade and overlapping portrait. The [banner height](src/components/website/banner.module.css) is `clamp(13rem, 10rem + 13vw, 19rem)`. The portrait overlaps by 80px on phones and 96px on desktop. Leave room for the fixed controls and normal touch scrolling.
- The [meadow](src/components/website/meadow.tsx) closes the scene at ground level. Keep the gradual fade from the page into the sky, small clouds, distant valley and gently swaying flowers. Match the banner’s daylight and twilight. Keep the closing message readable.

### Layout and motion

- **Typography.** Use self-hosted Inter with `cv11`, `ss03`, `cv05` and `cv06`. Keep headings semibold and tightly tracked. Use monospace for dates and compact metadata. Match the OpenType settings in the social renderer when changing the font.
- **Color.** Use the monochrome [theme tokens](src/app/globals.css) for text, controls and the contribution graph. The sky, meadow and project artwork carry the color.
- **Layout.** Mobile first, with 16px content gutters and an edge-to-edge banner. At 768px and above, the continuous frame is 680px with 24px gutters and a 632px content column. This supersedes the original 600px main. The pane is slightly lighter than the dotted margins. Keep the frame square, with fine borders and no heavy shadow.
- **Margins.** Leave the dotted desktop margins clear. The [original SVG doodles](src/components/website/margin-notes.tsx) are intentionally unmounted. Keep the source available if the design changes.
- **Motion.** Kartikeya likes playful motion with a purpose, modest scale changes, and a little spring. Preserve stillness between actions. Test timing by using the page. The theme switch felt slow at 360ms, while the original 260ms project reveal felt rushed.

### Navigation

The [header](src/components/website/header.tsx) uses two fixed 44px glass controls. Both share a subtle white rim, 12px blur and 95% press scale. Keep the lighter ink and 30% white tint in light mode. The sun and moon morph during the 180ms theme crossfade.

The menu button expands directly into a 204px-wide list with icons. Use color to highlight the current and hovered links at a consistent medium weight. Keep the hamburger hidden while open. Preserve Escape with focus return, outside dismissal, reduced motion and section offsets. Omit Activity when its data is unavailable.

### Content

- **Intro.** Keep the overlapping portrait, “Hi, I’m Kartikeya” heading, engineering bio and right-aligned interests with the animated kaomoji.
- **Work.** Keep the linked Kosmic Play Labs entry compact, with the role, contract details and project summary visible.
- **Projects.** Stack the screenshot above the description on phones and place it beside the copy on desktop. Give each project a single preview with descriptive alt text in the enlarged dialog. Preserve Escape and focus return. Keep the year and WIP badge outside the heading, with demo and GitHub links below the card content.
- **Writing.** Show up to three titles and dates on the homepage. Include descriptions on `/blog` only. Preserve shared title transitions and the All writing and Portfolio links below each article.
- **Activity.** Keep the contribution grid static with keyboard, hover and touch tooltips. Refresh hourly on the server. Hide the section and menu link when data is unavailable.
- **Connect.** Keep the conversational layout and spring-loaded email, Twitter and GitHub pills above the meadow. Preserve keyboard and touch access.
