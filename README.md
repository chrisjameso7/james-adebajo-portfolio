# James Adebajo, portfolio

Personal portfolio for James Adebayo Adebajo: products, press credits, projects, background and contact.

Built with [Astro](https://astro.build) and TypeScript as a fully static site. No client-side JavaScript, no tracking.

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
```

## Edit content

All text lives in `src/data/site.ts`: profile, projects, press credits, education, leadership and skills. Pages render from that file, so adding a project means adding one object to `projects`; it gets a card on the home page and its own page under `/work/`.

Each project has a `status` (`live`, `closed-test`, `in-development` or `hackathon`) shown as a label on the site. Keep it accurate.

Images go in `public/`.

## Deploy to Cloudflare Pages

1. In Cloudflare, go to Workers & Pages, create a Pages project and connect this repository.
2. Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.
3. Add a custom domain in the project settings when you have one, and update `site` in `astro.config.mjs`.
