# White Castle Motel — Website

Public marketing and booking website for **White Castle Motel, Eldoret**.

## Tech stack

- **Next.js 16** (App Router) and **React 19**
- **TypeScript**
- **Tailwind CSS v4** with shadcn/ui components
- **TanStack Query** for client data fetching

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run the TypeScript checker |
| `npm run lint` | Run ESLint |
| `npm run format` | Format TypeScript and TSX files with Prettier |

## SEO

Canonical URLs, Open Graph, Twitter cards, the sitemap and robots.txt are all
generated from code.

| Concern | Where |
| --- | --- |
| Canonical host, titles, OG image | `lib/seo.ts` |
| Business name, phone, address, geo | `lib/site-config.ts` |
| Hotel/WebSite structured data | `lib/structured-data.ts` |
| Sitemap | `app/sitemap.ts` |
| Robots | `app/robots.ts` |
| Social preview image | `public/assets/images/og-image.jpg` (1200×630) |

Environment variables:

- `NEXT_PUBLIC_SITE_URL` — production origin used for canonicals and the
  sitemap. Defaults to `https://eldoretwhitecastle.com`; set it to the real
  domain before going live (preview deployments should not be indexed).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — optional Search Console token.

When the phone number, address, room count or check-in times change, update
`lib/site-config.ts` so the JSON-LD stays accurate.

## UI components

Add shadcn/ui components with:

```bash
npx shadcn@latest add button
```

This places the primitives in `components/ui/`. Import components using the `@/` alias:

```tsx
import { Button } from "@/components/ui/button"
```
