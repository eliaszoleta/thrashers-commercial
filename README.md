# Legacy Sisters Southern Cleaning Solutions website (formerly Thrasher's Commercial Cleaning)

TanStack Start + React + TypeScript + Tailwind CSS. Built from the same template as our other cleaning-client sites.
See `AGENTS.md` for what's on the site and what still needs the owners' input.

## Development

```sh
bun install
bun run build
```

## Deploying (Vercel)

Import this repo in Vercel (Framework preset: Other, defaults for everything else).
The build (`vite build`) outputs `.vercel/output`, which Vercel deploys as-is.
Every push to `main` redeploys the live site.
