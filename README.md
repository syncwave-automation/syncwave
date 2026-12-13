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

To build an optimized production version and run it:

```bash
npm run build
npm start
```

This serves the built site at **http://localhost:3000** (or `-p <port>` as
above). Every page is statically generated, so `npm run build` is also the
fastest way to catch any content/type errors before deploying.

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

This is a standard Next.js app, so it deploys to Vercel, Netlify, or any
Node host that can run `npm run build && npm start`. No environment
variables or external services are required for the current feature set.
