import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { getPageMeta } from './data/metadata.js'
import { services } from './data/services.js'
import { projects } from './data/projects.js'
import { products } from './data/products.js'

export const routes = [
  '/', '/services', '/work', '/products', '/about', '/contact', '/privacy', '/terms',
  ...services.map(({ slug }) => `/services/${slug}`),
  ...projects.map(({ slug }) => `/work/${slug}`),
  ...products.map(({ slug }) => `/products/${slug}`),
]

const knownRoutes = new Set(routes)

/** Render the same component tree used by the browser, with no browser globals required. */
export function render(path = '/') {
  const normalized = path.replace(/\/+$/, '') || '/'
  return {
    html: renderToString(<App path={normalized} />),
    meta: getPageMeta(normalized),
    status: knownRoutes.has(normalized) ? 200 : 404,
  }
}
