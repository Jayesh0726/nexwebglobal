# Static page rendering

`prerender.mjs` runs after the ordinary Vite browser build. It renders all 24 routes through the same React components the browser hydrates, placing visible page content, page-specific titles, descriptions, canonical links, Open Graph and Twitter metadata directly in each page's HTML.

Run `npm run build` when the root build script includes both Vite and this step. To run the rendering step separately after a client build, use `node scripts/prerender.mjs`.

Set `SITE_URL` to the verified production origin before building, for example `https://nexwebglobal.com`. It must include `http://` or `https://` and must not include a subdirectory, query, or fragment. If omitted, the provisional default is `https://nexwebglobal.com`. Confirm this domain before publishing so canonical URLs, social metadata, `sitemap.xml`, and `robots.txt` identify the deployed site correctly.

The output is `dist/index.html`, an `index.html` in each route directory, `dist/404.html` with a `noindex` directive, `dist/sitemap.xml`, and `dist/robots.txt`. Deploy the complete `dist` directory. The temporary `.ssr` directory contains the build-time server bundle and is not part of the published site. The bundled Node server serves the route directories and responds with status 404 for unknown pages.

Static HTML hosting serves the pages without JavaScript. Forms and interactive demonstrations activate after hydration. The inquiry endpoint still requires the Node server or an equivalent server-side deployment; static hosting alone cannot save an inquiry.
