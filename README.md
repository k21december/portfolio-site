This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Flight-controller page (`/work/flight-controller`)

A hand-written page instead of the generic `/work/[slug]` template, because it needs figures, a metrics table and equations. The `[slug]` route skips that slug in `generateStaticParams`; the project entry in `src/data/projects.ts` still drives the card on `/work`.

- **Equations** are rendered with KaTeX at build time (`katex.renderToString` in a server component). The page ships KaTeX's CSS and fonts but no KaTeX JavaScript. Every equation is transcribed from `src/ekf.cpp`, `src/controller.cpp` and `src/mixer.cpp` in the flight-controller repo.
- **Images** in `public/images/projects/flight-controller/` are all generated from the source repo, none drawn by hand or by an image model. Regenerate with:

  ```bash
  bash scripts/flight-controller/make_assets.sh /path/to/flight-controller
  ```

  It needs `kicad-cli` 9 with `kicad-packages3d` (3D renders, copper SVGs, schematic PDF), `pdftoppm` (schematic PNG), `npx @mermaid-js/mermaid-cli` with Chrome (architecture SVG from the repo README's mermaid block), a built `fc_sim` (runs `--record`), and Python with matplotlib (`scripts/flight-controller/plots.py`).
- The plots shift `estimates_live.csv` (relative to the first GPS fix) into the truth frame using the offset in `log.csv`; truth only exists in `log.csv` at 2 Hz.
- The old "Autonomous Drone Navigation System" entry was replaced: it claimed flight results (under 5 % drift, 50+ Hz) that the repo says never happened.
