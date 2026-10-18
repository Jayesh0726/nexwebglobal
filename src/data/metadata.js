import { services } from './services'
import { projects } from './projects'
import { products } from './products'

const pageMeta = {
  '/': { title: 'Nexwebglobal — Design-led digital engineering', description: 'Thoughtful design and reliable engineering for websites, web applications, mobile products, and SaaS platforms. Build your next digital product with Nexwebglobal.' },
  '/services': { title: 'Our Services — Nexwebglobal', description: 'Website development, custom web applications, mobile apps, SaaS engineering, product design, automation, and cloud services.' },
  '/work': { title: 'Selected Work & Product Concepts — Nexwebglobal', description: 'Explore six fictional demonstration projects across websites, applications, mobile experiences, and SaaS platforms.' },
  '/products': { title: 'SaaS Product Concepts — Nexwebglobal', description: 'Explore Atlas HRMS, FlowDesk, and InsightBoard: fictional SaaS concepts designed around useful everyday business workflows.' },
  '/about': { title: 'About the Studio — Nexwebglobal', description: 'Meet the approach behind Nexwebglobal: thoughtful design, practical engineering, and a clear path from idea to launch.' },
  '/contact': { title: 'Start a Project — Nexwebglobal', description: 'Shape your next website, application, or SaaS idea. Prepare a project inquiry and tell Nexwebglobal what you would like to build.' },
  '/privacy': { title: 'Preview Privacy Notice — Nexwebglobal', description: 'Privacy information for this Nexwebglobal website preview and its private server-side demonstration inquiry inbox.' },
  '/terms': { title: 'Preview Terms — Nexwebglobal', description: 'Terms and demonstration content information for the Nexwebglobal website preview.' },
}

export function getPageMeta(path = '/') {
  const normalized = path.replace(/\/+$/, '') || '/'
  if (pageMeta[normalized]) return pageMeta[normalized]
  const service = services.find((item) => normalized === `/services/${item.slug}`)
  if (service) return { title: `${service.title} — Nexwebglobal`, description: service.description }
  const project = projects.find((item) => normalized === `/work/${item.slug}`)
  if (project) return { title: `${project.title} — Demonstration Project — Nexwebglobal`, description: project.description }
  const product = products.find((item) => normalized === `/products/${item.slug}`)
  if (product) return { title: `${product.title} — Product Concept — Nexwebglobal`, description: product.description }
  return { title: 'Page Not Found — Nexwebglobal', description: 'Find your way back to Nexwebglobal’s services, selected work, and product concepts.', status: 404 }
}
