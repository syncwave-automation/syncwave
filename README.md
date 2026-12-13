# Syncwave Website

Marketing website for **Syncwave Automation Private Limited** — modular home
and industrial automation. Built with Next.js (App Router) and TypeScript,
styled with Tailwind CSS v4 in a clean, light theme with a soothing
neutral-gray palette and the Syncwave green as accent.

## 1. Get the code

If this project lives in a Git repository, clone it:

```bash
git clone <repository-url>
cd syncwave_website
```

If you instead received this as a folder/zip (no Git remote yet), just copy
it wherever you want and open a terminal in that folder.

## 2. Prerequisites

- **Node.js 20 or later** (LTS recommended). Check your version:
  ```bash
  node -v
  ```
- npm (comes with Node). Yarn/pnpm/bun also work if you prefer — just swap
  the commands below.

> If npm prints a warning like `npm vX does not support Node.js vY`, it's
> harmless here — the site builds and runs fine regardless.

## 3. Install dependencies

From the project root:

```bash
npm install
```

## 4. Run it locally (development)

```bash
npm run dev
```

Then open **http://localhost:3000** in your browser. The page hot-reloads as
you edit files.

To use a different port (e.g. if 3000 is taken):

```bash
npm run dev -- -p 3344
```

## 5. Production build

The site is configured for **static export** (`output: "export"` in
`next.config.ts`) — there is no server at runtime, just plain HTML/CSS/JS.

```bash
npm run build
```

This writes the full static site to the `out/` folder. `npm run build` is
also the fastest way to catch any content/type errors before deploying.
To preview the exported output locally:

```bash
npx serve out
```

## 6. Lint

```bash
npm run lint
```

## Project structure

```
app/                   Pages (Next.js App Router)
  page.tsx             Home
  products/            Products index + /products/[slug] detail pages
  industrial/          Industrial & enterprise automation page
  about/, contact/     Company pages
  legal/               Terms, Privacy, Refund, Shipping, Disclaimer
  globals.css          Design tokens (colors), live background, component styles
components/            Navbar, Footer, cards, contact form, SVG diagrams
lib/site.ts            Single source of truth: company info, product data, nav links
public/
  brand/               Logo files
  images/street-light/ Diagrams extracted from the street light pitch deck
```

### Editing content

- **Company info, emails, address, CIN, nav links**: `lib/site.ts`
- **Products** (add/edit/remove): the `products` array in `lib/site.ts` — the
  products index and each `/products/[slug]` page are generated from it
  automatically, so adding a product there is usually enough.
- **Colors / theme**: CSS variables at the top of `app/globals.css`.
- **Switch & Pump controller diagrams**: plain SVG components in
  `components/diagrams/` — easy to tweak or replace with real product
  diagrams later.

## Deploying

The site builds to a static `out/` folder (see above), so it deploys to any
static host — Cloudflare Pages, Netlify, GitHub Pages, S3, etc. No
environment variables or backend services are required.

### Cloudflare Pages

**Option A — connect the Git repo (recommended):**

1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, and pick this repository.
2. Build settings:
   - **Framework preset:** Next.js (Static HTML Export) — or just set the fields manually:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Save and deploy. Every push to `main` will auto-deploy; pull requests get preview URLs.

**Option B — deploy from the CLI with Wrangler:**

```bash
npm run build
npx wrangler login          # once, opens a browser to authenticate
npx wrangler pages deploy out --project-name=syncwave
```

(`wrangler pages deploy` will offer to create the Pages project on first run
if `syncwave` doesn't exist yet.)

### Custom domain

Once deployed, attach `syncwaveautomation.com` (or whichever domain) under
the Pages project's **Custom domains** tab — Cloudflare handles DNS and TLS
automatically if the domain's nameservers are already on Cloudflare.
