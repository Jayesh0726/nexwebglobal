import { Arrow } from '../ui/index.jsx'
const capabilities = [
  ['Digital experiences', 'Distinctive websites that turn a first impression into a lasting connection.', '/services/website-development'],
  ['Web applications', 'Powerful, intuitive platforms that make complex work feel simple.', '/services/web-applications'],
  ['Mobile products', 'Thoughtful iOS and Android experiences, made for life on the move.', '/services/mobile-applications'],
  ['SaaS engineering', 'From first prototype to a product your customers grow with.', '/services/saas-development'],
]
export default function CapabilitiesSection() {
  return <section className="capabilities container" id="capabilities" aria-label="Selected capabilities">{capabilities.map(([title, description, href], index) => <a href={href} className="capability" key={title} data-reveal><span className="capability-number">0{index + 1}<Arrow size={16} /></span><h2>{title}</h2><p>{description}</p></a>)}</section>
}
