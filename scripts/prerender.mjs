import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const distDirectory = path.join(projectRoot, 'dist')
const serverDirectory = path.join(projectRoot, '.ssr')
const rootPlaceholder = /<div\s+id=["']root["']\s*>\s*<\/div>/
const templatePath = path.join(distDirectory, 'index.html')
const cachedTemplatePath = path.join(serverDirectory, 'client-template.html')

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function siteOrigin() {
  const configured = process.env.SITE_URL || 'https://nexwebglobal.com'
  const url = new URL(configured)
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be a complete website origin, such as https://nexwebglobal.com, without a path or credentials.')
  }
  return url.origin
}

async function getClientTemplate() {
  const current = await readFile(templatePath, 'utf8')
  if (rootPlaceholder.test(current)) return current
  // Preserve repeatability when this script is rerun after an earlier prerender.
  try {
    const cached = await readFile(cachedTemplatePath, 'utf8')
    if (rootPlaceholder.test(cached)) return cached
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  throw new Error('The client HTML template is unavailable. Run vite build before prerendering.')
}

function documentHtml(template, rendered, pathname, origin) {
  const { html, meta, status } = rendered
  const canonical = `${origin}${pathname}`
  const image = `${origin}/assets/images/hero/hero-main.webp`
  const metadata = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Nexwebglobal" />',
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    ...(status === 404
      ? ['<meta name="robots" content="noindex, follow" />']
      : [`<link rel="canonical" href="${escapeHtml(canonical)}" />`, `<meta property="og:url" content="${escapeHtml(canonical)}" />`]),
  ].join('\n    ')

  const headReady = template
    .replace(/\s*<title>[\s\S]*?<\/title>/gi, '')
    .replace(/\s*<meta\s+[^>]*(?:name|property)=["'](?:description|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, '')
    .replace(/\s*<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace('</head>', () => `    ${metadata}\n  </head>`)
  return headReady.replace(rootPlaceholder, () => `<div id="root" data-prerendered="true">${html}</div>`)
}

async function prerender() {
  const origin = siteOrigin()
  const template = await getClientTemplate()
  // This separate output directory keeps the already-built browser assets intact.
  await build({
    root: projectRoot,
    logLevel: 'warn',
    ssr: { noExternal: ['gsap', '@gsap/react', 'lenis'] },
    build: {
      ssr: path.join(projectRoot, 'src/entry-server.jsx'),
      outDir: serverDirectory,
      emptyOutDir: true,
      copyPublicDir: false,
      minify: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  })
  await writeFile(cachedTemplatePath, template, 'utf8')
  const { render, routes } = await import(pathToFileURL(path.join(serverDirectory, 'entry-server.mjs')).href)

  for (const pathname of routes) {
    if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(pathname)) throw new Error(`Unsafe output route: ${pathname}`)
    const rendered = render(pathname)
    if (rendered.status !== 200 || !rendered.html.includes('<main')) throw new Error(`Unable to render route: ${pathname}`)
    const directory = pathname === '/' ? distDirectory : path.join(distDirectory, pathname.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(path.join(directory, 'index.html'), documentHtml(template, rendered, pathname, origin), 'utf8')
  }

  const notFound = render('/404')
  await writeFile(path.join(distDirectory, '404.html'), documentHtml(template, notFound, '/404', origin), 'utf8')
  const locations = routes.map((route) => `  <url><loc>${escapeHtml(`${origin}${route}`)}</loc></url>`).join('\n')
  await writeFile(path.join(distDirectory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`, 'utf8')
  await writeFile(path.join(distDirectory, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`, 'utf8')
  console.log(`Prerendered ${routes.length} pages and a noindex 404 page. Sitemap origin: ${origin}`)
}

await prerender()
