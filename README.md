# Globe Tour

Landing page for Globe Tour, a travel agency in Oujda specialising in Umrah, Hajj and tourism trips. Arabic (RTL) only.

> Client project, published with the client's permission as a portfolio piece. All texts, prices, reviews and contact details are placeholders.

**Live demo:** https://globetour-oujda.netlify.app

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · React Router · Lucide

## Getting started

Requires Node.js 22.12 or newer (see `.nvmrc`).

```bash
npm install
npm run dev
```

| Script              | Purpose                                           |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the dev server                              |
| `npm run build`     | Type-check and build for production               |
| `npm run preview`   | Serve the production build locally                |
| `npm run lint`      | Run ESLint                                        |
| `npm run format`    | Format everything with Prettier                   |
| `npm run typecheck` | Type-check only                                   |
| `npm run images`    | Convert jpg/png to webp (`-- --clean` applies it) |

## Project structure

```
src/
├── components/
│   ├── layout/     Header, mobile menu, footer, root layout, scroll manager
│   ├── sections/   One file per landing page section
│   └── ui/         Reusable primitives (Button, Section, Accordion, Reveal...)
├── data/           All site content (texts, links, prices, contact details)
├── hooks/          Shared hooks
├── lib/            Helpers (cn, motion variants, formatters, whatsapp)
├── pages/          Route components (home, privacy, terms, not found)
├── assets/         Images (partners/ is read automatically)
└── styles/         globals.css: design tokens (@theme), patterns, base styles
```

## Editing content

Texts and numbers live in `src/data/`, not inside components:

- Contact details and social links: `data/site.ts`
- Navigation and footer links: `data/navigation.ts`
- Section content: `data/hero.ts`, `about.ts`, `services.ts`, `packages.ts`, `testimonials.ts`, `faq.ts`, `support.ts`
- Legal pages: `data/legal.ts`
- Partner logos: drop image files into `src/assets/images/partners/` (the file name becomes the alt text)

To mark the main offer in the packages section, set `featured: true` on one item in `data/packages.ts`.

## Visual identity

- Gold (`brand`) on warm black (`ink-strong`), with an ivory `surface` for alternating sections.
- Arch-shaped images echo mihrab architecture; the eight-pointed star (`bg-star-pattern`, `StarMark`) is the recurring ornament.
- Amiri for display text, IBM Plex Sans Arabic for body text, Cairo for small headings.

## Design tokens

Colors, fonts, shadows and the content width are tokens in `src/styles/globals.css` (`@theme`). Use the semantic names (`bg-brand`, `text-ink`, `text-muted`, `bg-surface`, `max-w-page`, `font-display`) instead of raw values. Motion helpers live in `src/lib/motion.ts`.

## Images

Run `npm run images` after adding jpg or png files: it converts them to webp and prints the size change. Add `-- --clean` to update imports and remove the originals. Prefer portrait photos for the arch-shaped slots (hero and about).

## Conventions

- Conventional Commits (`feat:`, `fix:`, `refactor:`...), one logical change per commit.
- Code comments in English, short and only where they add information.
- Kebab-case file names and named exports.
- Prefer logical Tailwind utilities (`ms-`, `ps-`, `start-`) over left/right.

## Deployment

The app is a single-page app with client-side routes (`/privacy`, `/terms`), so the host must serve `index.html` for every path.

Cloudflare Pages (recommended):

- Build command: `npm run build`
- Output directory: `dist`
- Node version: read from `.nvmrc`
- No rewrite file is needed; Pages treats the project as an SPA automatically.

Netlify needs `public/_redirects` containing `/*  /index.html  200`. Vercel needs a rewrite of every path to `/index.html`.

## Before launch

- [ ] Replace placeholder contact details, social links and WhatsApp number (`data/site.ts`)
- [ ] Replace sample prices, offers and package photos (`data/packages.ts`)
- [ ] Replace placeholder reviews, FAQ answers and legal text, and review the legal pages with a lawyer
- [ ] Replace the hero and about photos with high-resolution portrait images
- [ ] Add the real partner logos to `src/assets/images/partners/`
- [ ] Set the real domain in `index.html` (canonical, Open Graph, JSON-LD)
- [ ] Add `public/og-image.jpg` (1200×630) and `public/favicon.png`
- [ ] Remove `noindex` from `index.html` and replace `public/robots.txt` with an allowing version

## Credits

Designed and developed by [MohamedZain](https://github.com/MohamedZainAlabdeen/).

The site content, name and logo belong to the client. The source code is published for portfolio purposes only; see `LICENSE`.
