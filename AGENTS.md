# Portfolio contributor guide

## Workflow

- Check `git status -sb` before editing. Use the branch specified for the task, otherwise stay on the current branch. Preserve unrelated work.
- Use pnpm and keep `pnpm-lock.yaml` in sync with dependency changes. Install with `pnpm install --frozen-lockfile`.
- Run `pnpm dev` for local development. If pnpm is unavailable on Windows, set `$env:COREPACK_ENABLE_AUTO_PIN='0'` and use `corepack.cmd pnpm@10.34.10` in place of `pnpm`.
- Use Conventional Commits with a short imperative summary, such as `feat: add project filters`, `fix: prevent mobile overflow`, or `docs: update contributor guide`. Keep commits focused and review the staged diff.

## Architecture and styling

- The site uses Next.js App Router, React 19, and TypeScript. Compose sections in `src/app/page.tsx`. Root providers, fonts, metadata, and analytics live in `src/app/layout.tsx`.
- Keep portfolio sections in `src/components/website` and reusable primitives in `src/components/ui`. Use the `@/` import alias and `cn` from `@/lib/utils` for conditional classes.
- Prefer server components. Keep browser interactions and Motion animations in client components. GitHub activity is fetched on the server with hourly revalidation and an empty-data fallback.
- Use Tailwind v4 and the light and dark theme tokens in `src/app/globals.css`. Static assets live in `public` and Tegaki handwriting data lives in `src/fonts`.

## Verification

- Run `pnpm lint` for code changes and `pnpm build` to verify production builds. Google Fonts may require network access.
- For UI changes, check narrow and wide screens, both themes, keyboard navigation, and reduced motion. Verify the page remains usable if GitHub activity is unavailable.
