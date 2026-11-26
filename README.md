# Nizam Ahamad — portfolio

A personal site for a full-stack developer: a counted preloader, an oversized
name, a services marquee, a selected-work grid with parallax and a
cursor-following label, an about teaser and an expanding services list. Each
project has a case-study page with a next-project link, and there is a full
about page. Contact is a plain `mailto:` link; there is no form and no backend
beyond a health check.

Live at https://my-portfolio-nt79zh.freebuff.site

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test tests
```

## Make it yours

- `src/data/site.ts` is the whole site: name, role, location, socials,
  projects, services and experience. Images live in `public/images`; each
  project has a cover, and some have a second `detail` shot used on the
  case-study page.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic
  buttons, the rotating badge).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a
  squircle via `corner-shape`; true circles use `.round`.
- `src/worker/index.ts` only serves `/api/health` plus the built assets.
- `public/og.png` is the 1200×630 social share card referenced from
  `index.html`; replace it if the name, role or URL changes.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
