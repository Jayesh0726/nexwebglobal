# Nexwebglobal

A responsive digital engineering studio website built with React, Vite, Tailwind CSS 4, GSAP with `@gsap/react`, and Lenis. Includes service and product pages, fictional portfolio previews, interactive product demos, and a project inquiry form.

The interface includes a floating segmented navbar, animated mobile navigation, accessible word and character heading reveals, scroll-driven portfolio motion, and an animated editorial footer. Motion honors reduced-motion preferences; decorative loops pause offscreen. See [verification notes](docs/verification.md).

## Run locally

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development with the inquiry API middleware. |
| `npm run build` | Build browser assets and prerender 24 routes plus a 404 page into `dist/`. |
| `npm start` | Serve the built site and inquiry API with the Node server. Build first. |
| `npm run preview` | Preview the static Vite build; use `npm start` to test inquiry submissions. |
| `npm run lint` | Run ESLint. |
| `npm run test:api` | Run isolated inquiry validation, persistence, and error-handling tests. |
| `npm run test:site` | Check rendered HTML, internal destinations, assets, and unique metadata after building. |

The production server defaults to `http://127.0.0.1:4173`; configure `HOST` and `PORT` for your environment.

## Build and deployment

The build writes visible React content, page-specific titles, descriptions, canonical links, and social metadata into each route's HTML. It also creates `sitemap.xml`, `robots.txt`, and a `noindex` 404 page. Deploy the full `dist/` directory; `.ssr/` is only a build intermediate.

Set `SITE_URL` to the verified production origin **before building**. Its provisional default is `https://nexwebglobal.com`; confirm or replace it before deployment so canonical and sitemap URLs identify the real site. Supply an origin without a subdirectory, query, or fragment. For example, in PowerShell:

```powershell
$env:SITE_URL = 'https://your-verified-domain.com'
npm run build
npm start
```

`npm start` provides `POST /api/inquiries`. Static-only hosting requires an equivalent server-side API integration before the form can save submissions. See [rendering notes](scripts/README.md) and [server documentation](server/README.md).

## Inquiry storage and launch content

The server stores inquiries in `.data/inquiries.jsonl` on the private server filesystem. Set `INQUIRIES_DIR` to a writable, private persistent directory to override this location. Keep inquiry data outside public hosting and source control. The current implementation saves inquiries locally and **does not send email**.

Portfolio examples, product demonstrations, company details, and preview privacy/terms content need real, approved business information before launch. Configure the intended inquiry destination and delivery service if email notifications are required; update form messages to match the deployed behavior.

## Project layout

| Location | Contents |
| --- | --- |
| `src/components/home/` | Homepage sections. |
| `src/components/layout/` | Shared navigation, footer, and page layout. |
| `src/components/products/` | Product previews and interactive demonstrations. |
| `src/components/portfolio/` | Project cards, filters, and project displays. |
| `src/components/contact/` | Inquiry form and confirmation states. |
| `src/components/ui/` | Reusable interface components. |
| `src/data/`, `src/pages/` | Site content and route-level pages. |
| `src/styles/`, `src/lib/` | Styling, motion, and shared utilities. |
| `server/` | Production HTTP server, inquiry handler, and API tests. |
| `scripts/` | Static rendering and SEO output. |
| `public/assets/` | Optimized images, locally hosted fonts, and licenses. |

Manrope and Inter are self-hosted. Image source credits, font licenses, and the original generated hero prompt are recorded in [asset credits](public/assets/ASSET-CREDITS.md).

## Verification and local performance

Validation includes linting, the production build, API tests, responsive homepage QA at eight viewport sizes, and inner-page width checks. These checks do not establish a Lighthouse score or real-user performance rating.

Add `?measure=1` to a page URL and open the browser console to inspect observed LCP, CLS, and interaction event durations for that visit where supported. These are local diagnostic observations, not field Core Web Vitals or a validated INP measurement. Measure the deployed site with representative devices, networks, and real traffic before making performance claims.
