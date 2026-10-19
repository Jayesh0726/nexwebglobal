import AnimatedText from '../components/motion/AnimatedText.jsx'
import { useState } from 'react'
import { Arrow, Button, SectionLabel } from '../components/ui'
import ProjectVisual from '../components/portfolio/ProjectVisual'
import Dashboard from '../components/products/Dashboard'
import ContactForm from '../components/contact/ContactForm'
import ServiceMotionIcon from '../components/services/ServiceMotionIcon.jsx'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { products } from '../data/products'
import { technologies } from '../data/technologies'
import '../styles/pages.css'

const workFilters = ['All', 'Websites', 'Web applications', 'Mobile apps', 'SaaS']

function Breadcrumb({ section, href, title }) {
  return (
    <nav className="page-breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span aria-hidden="true">/</span>
      {title ? <><a href={href}>{section}</a><span aria-hidden="true">/</span><span aria-current="page">{title}</span></> : <span aria-current="page">{section}</span>}
    </nav>
  )
}

function PageHero({ label, title, accent, description, children, className = '' }) {
  return (
    <section className={`page-hero container ${className}`}>
      <SectionLabel>{label}</SectionLabel>
      <AnimatedText as="h1">{title}{accent && <><br /><span>{accent}</span></>}</AnimatedText>
      <div className="page-hero-bottom">
        <p>{description}</p>
        {children}
      </div>
    </section>
  )
}

function PageCTA({ title = 'Something in mind?', text = 'Let’s give your next idea a clear direction and a thoughtful foundation.' }) {
  return (
    <section className="page-cta container">
      <div><SectionLabel>THE NEXT CHAPTER</SectionLabel><AnimatedText>{title}</AnimatedText><p>{text}</p></div>
      <Button href="/contact">Start a Project</Button>
    </section>
  )
}

function ProjectCard({ project, index = 0 }) {
  return (
    <a className={`page-project-card page-project-card-${index % 3}`} href={`/work/${project.slug}`}>
      <div className="page-project-image"><ProjectVisual type={project.visual} /><span className="page-project-open" aria-hidden="true"><Arrow diagonal size={22} /></span></div>
      <div className="page-project-meta"><span>{project.category}</span><span>Demonstration concept</span></div>
      <div className="page-project-title"><h2>{project.title}</h2><Arrow diagonal /></div>
      <p>{project.description}</p>
    </a>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero label="OUR CAPABILITIES" title="One idea." accent="Every possibility." description="From the first sketch to the final release, we connect design and engineering to build digital products with purpose.">
        <a className="page-text-link" href="#service-list">Explore our services <Arrow /></a>
      </PageHero>
      <section id="service-list" className="page-service-list container" aria-label="Our services">
        {services.map((service) => (
          <a className="page-service-row" href={`/services/${service.slug}`} key={service.slug}>
            <span className="page-row-number">/{service.number}</span>
            <ServiceMotionIcon service={service.slug} />
            <div className="page-service-name"><h2>{service.title}</h2><div className="page-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            <p>{service.description}</p><span className="page-service-arrow"><Arrow diagonal size={28} /></span>
          </a>
        ))}
      </section>
      <section className="section container page-split">
        <div><SectionLabel>CONNECTED BY DESIGN</SectionLabel><AnimatedText className="page-heading">Good work happens<br />between disciplines.</AnimatedText></div>
        <div className="page-rich-copy"><p className="page-lead">The interface, the architecture, and the way your team uses a product all influence each other.</p><p>We look at the complete experience. That means asking useful questions early, making decisions together, and carrying the same attention to detail through design, development, testing, and deployment.</p><Button href="/about" variant="outline">Our approach</Button></div>
      </section>
      <PageCTA />
    </>
  )
}

function ServiceDetail({ service }) {
  const related = projects.filter((project) => project.visual === service.visual || (service.slug === 'saas-development' && project.category === 'SaaS')).slice(0, 2)
  return (
    <>
      <div className="container"><Breadcrumb section="Services" href="/services" title={service.shortTitle} /></div>
      <PageHero label={`CAPABILITY / ${service.number}`} title={service.title} description={service.description} className="page-detail-hero">
        <Button href="/contact">Discuss your project</Button>
      </PageHero>
      <section className="container page-service-feature" aria-label={`${service.shortTitle} visual concept`}><ProjectVisual type={service.visual} /><span className="page-image-caption">Illustrative product concept · Nexwebglobal</span></section>
      <section className="section container page-split">
        <div><SectionLabel>THE APPROACH</SectionLabel><AnimatedText className="page-heading">A clear purpose.<br />A considered solution.</AnimatedText></div>
        <div className="page-rich-copy"><p className="page-lead">{service.approach}</p><p>Every project begins with a conversation. We clarify your goals, users, priorities, and constraints, then shape a scope that gives the work a useful direction.</p><div className="page-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      </section>
      <section className="page-deliverables-band"><div className="container page-split"><div><SectionLabel>WHAT WE CAN BUILD TOGETHER</SectionLabel><AnimatedText className="page-heading">The details<br />make the difference.</AnimatedText><p className="page-muted">The final deliverables are shaped around your project.</p></div><ol className="page-deliverables">{service.deliverables.map((item, index) => <li key={item}><span>0{index + 1}</span><h3>{item}</h3><Arrow diagonal size={20} /></li>)}</ol></div></section>
      {related.length > 0 && <section className="section container"><div className="page-section-top"><div><SectionLabel>AN EXAMPLE OF THE POSSIBILITIES</SectionLabel><AnimatedText className="page-heading">Ideas in practice.</AnimatedText></div><a className="page-text-link" href="/work">Explore all work <Arrow diagonal /></a></div><div className="page-work-grid page-work-grid-related">{related.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></section>}
      <section className="container page-related-services"><SectionLabel>EXPLORE MORE</SectionLabel><div>{services.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => <a href={`/services/${item.slug}`} key={item.slug}>{item.shortTitle}<Arrow diagonal /></a>)}</div></section>
      <PageCTA title="Let’s make it useful." text="Tell us what you want to build. We’ll help you find a practical way forward." />
    </>
  )
}

function WorkPage() {
  const [filter, setFilter] = useState('All')
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)
  return (
    <>
      <PageHero label="SELECTED WORK" title="A closer look" accent="at what we build." description="A collection of digital experiences, applications, and product concepts. Different challenges. The same attention to detail.">
        <div className="page-demo-note"><span className="page-note-dot" /> All projects are fictional demonstration concepts.</div>
      </PageHero>
      <section className="container page-work-section" aria-label="Project collection">
        <div className="page-filter-row" role="group" aria-label="Filter projects by type">{workFilters.map((item) => <button type="button" key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<span>{item === 'All' ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}</div>
        <p className="page-sr-only" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} for {filter}.</p>
        <div className="page-work-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>
      <PageCTA title="Your idea could be next." text="Let’s explore what a thoughtful digital experience could do for your business." />
    </>
  )
}

function ProjectDetail({ project }) {
  const nextProject = projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length]
  return (
    <>
      <div className="container"><Breadcrumb section="Our work" href="/work" title={project.title} /></div>
      <section className="container page-case-hero"><div><SectionLabel>DEMONSTRATION CONCEPT</SectionLabel><AnimatedText as="h1">{project.title}<span className="page-title-dot">.</span></AnimatedText><p>{project.description}</p></div><span className="page-case-category">{project.category} <Arrow diagonal size={25} /></span></section>
      <section className={`page-case-cover page-case-cover-${project.visual}`} aria-label={`${project.title} interface concept`}><div className="container"><ProjectVisual type={project.visual} /></div></section>
      <section className="container page-project-facts" aria-label="Project information"><div><span>INDUSTRY</span><p>{project.industry}</p></div><div><span>DISCIPLINES</span><p>Product design<br />Digital engineering</p></div><div><span>EXAMPLE TECHNOLOGIES</span><p>{project.stack.join(' · ')}</p></div><div><span>PROJECT STATUS</span><p>Fictional concept<br />No client engagement</p></div></section>
      <section className="section container page-case-story"><div className="page-story-index"><SectionLabel>01 / THE CHALLENGE</SectionLabel><span aria-hidden="true">↘</span></div><div><AnimatedText className="page-heading">A question worth<br />exploring.</AnimatedText><p className="page-lead">{project.challenge}</p></div></section>
      <section className="page-case-insight"><div className="container page-case-story"><div className="page-story-index"><SectionLabel>02 / THE DIRECTION</SectionLabel><span aria-hidden="true">↘</span></div><div><AnimatedText className="page-heading">Clarity in every<br />interaction.</AnimatedText><p className="page-lead">{project.solution}</p><ul className="page-feature-list">{project.features.map((feature) => <li key={feature}><span className="page-feature-plus" aria-hidden="true">+</span>{feature}</li>)}</ul></div></div></section>
      <section className="section container"><div className="page-detail-secondary"><div><SectionLabel>03 / THE EXPERIENCE</SectionLabel><AnimatedText className="page-heading">Designed to feel<br />like it belongs.</AnimatedText><p>Considered hierarchy, reusable components, and responsive layouts give this concept a consistent foundation across its key screens.</p><p className="page-muted">This is a demonstration of design and engineering possibilities. Any values shown in the interface are sample data.</p></div><div className="page-secondary-visual"><ProjectVisual type={project.visual} compact /></div></div></section>
      <section className="container page-next-project"><div><SectionLabel>NEXT CONCEPT</SectionLabel><a href={`/work/${nextProject.slug}`}><h2>{nextProject.title}</h2><Arrow diagonal size={48} /></a><span>{nextProject.category} · Demonstration concept</span></div><a className="page-next-visual" href={`/work/${nextProject.slug}`} aria-label={`Explore ${nextProject.title}`}><ProjectVisual type={nextProject.visual} compact /></a></section>
      <PageCTA />
    </>
  )
}

function ProductsPage() {
  return (
    <>
      <PageHero label="PRODUCT THINKING. PRACTICAL PURPOSE." title="Built around" accent="real business needs." description="Software should make everyday work feel a little simpler. Explore three SaaS concepts that put useful workflows at the center.">
        <div className="page-demo-note"><span className="page-note-dot" /> Fictional products. Tangible possibilities.</div>
      </PageHero>
      <section className="container page-product-collection" aria-label="Product concepts">{products.map((product, index) => <article className={`page-product-row ${index % 2 === 1 ? 'page-product-row-reverse' : ''}`} key={product.slug}><div className="page-product-preview"><Dashboard type={product.visual} /></div><div className="page-product-copy"><SectionLabel>CONCEPT / 0{index + 1}</SectionLabel><h2>{product.title}</h2><p>{product.description}</p><ul>{product.features.slice(0, 3).map((feature) => <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>)}</ul><Button href={`/products/${product.slug}`} variant="outline">Explore the product</Button><span className="page-product-disclaimer">Fictional demonstration product</span></div></article>)}</section>
      <PageCTA title="A product of your own?" text="We can help turn a specific business problem into a focused, useful SaaS experience." />
    </>
  )
}

function ProductDetail({ product }) {
  return (
    <>
      <div className="container"><Breadcrumb section="Products" href="/products" title={product.title} /></div>
      <PageHero label="A NEXWEBGLOBAL PRODUCT CONCEPT" title={product.title} description={product.description} className="page-detail-hero">
        <Button href="#product-demo">Explore the demo</Button>
      </PageHero>
      <section id="product-demo" className="page-product-demo-section"><div className="container"><div className="page-demo-toolbar"><span><span className="page-live-dot" /> Interactive interface preview</span><span>Sample data · No account required</span></div><Dashboard type={product.visual} interactive /><p className="page-demo-caption">Explore the available controls in this local interface demonstration. This fictional concept does not connect to live business systems or process real records.</p></div></section>
      <section className="section container page-split"><div><SectionLabel>LESS FRICTION. MORE CLARITY.</SectionLabel><AnimatedText className="page-heading">A useful place<br />for everyday work.</AnimatedText></div><div className="page-rich-copy"><p className="page-lead">{product.description}</p><p>This concept brings related information and actions into a coherent workspace. It demonstrates our approach to product structure, visual hierarchy, and reusable interface patterns.</p><p className="page-muted">{product.title} is a fictional demonstration product. The preview illustrates an example interface rather than a commercially available service.</p></div></section>
      <section className="page-product-features-band"><div className="container"><SectionLabel>INSIDE THE CONCEPT</SectionLabel><div className="page-product-features">{product.features.map((feature, index) => <article key={feature}><span className="page-row-number">0{index + 1}</span><h3>{feature}</h3><p>{['A considered overview that helps people find the information they need.', 'Clear actions and predictable interaction patterns for routine tasks.', 'Connected information with a consistent structure across the workspace.', 'Readable summaries that make the next conversation easier.'][index]}</p></article>)}</div></div></section>
      <section className="container section page-other-products"><div className="page-section-top"><div><SectionLabel>MORE POSSIBILITIES</SectionLabel><AnimatedText className="page-heading">Explore the collection.</AnimatedText></div><a href="/products" className="page-text-link">All products <Arrow diagonal /></a></div><div>{products.filter((item) => item.slug !== product.slug).map((item) => <a href={`/products/${item.slug}`} key={item.slug}><div><span>PRODUCT CONCEPT</span><h3>{item.title}</h3><p>{item.description}</p></div><Arrow diagonal size={30} /></a>)}</div></section>
      <PageCTA title="Build something useful." text="Bring us the workflow, challenge, or idea. We’ll help shape the product around it." />
    </>
  )
}

function AboutPage() {
  const principles = [
    ['Design and engineering, together.', 'Visual decisions and technical decisions influence the same experience. We keep both in the conversation from the beginning.'],
    ['Useful before anything else.', 'We ask who a product is for, what they need to do, and how we can make that experience clearer.'],
    ['Built to be built on.', 'Maintainability, accessible patterns, and coherent systems matter just as much as the first impression.'],
    ['A clear path forward.', 'Defined priorities, thoughtful communication, and practical next steps give the work direction through launch.'],
  ]
  return (
    <>
      <PageHero label="ABOUT NEXWEBGLOBAL" title="Thoughtful by design." accent="Practical by nature." description="We connect creative thinking with software engineering to help businesses turn ambitious ideas into useful digital experiences.">
        <Button href="/contact" variant="outline">Let’s build together</Button>
      </PageHero>
      <section className="container page-about-statement"><div className="page-about-symbol" aria-hidden="true"><span /><span /><span /><span /></div><div><SectionLabel>THE WAY WE SEE IT</SectionLabel><h2>Technology should<br />make complex things<br /><span>feel simple.</span></h2><p>That belief shapes the websites, applications, mobile experiences, and SaaS platforms we build. The goal is always a clear, considered experience supported by reliable engineering.</p></div></section>
      <section className="section container page-split"><div><SectionLabel>FROM IDEA TO EVERYDAY USE</SectionLabel><AnimatedText className="page-heading">The whole picture.<br />The small details.</AnimatedText></div><div className="page-rich-copy"><p className="page-lead">Nexwebglobal brings research, design, development, and deployment into one connected process.</p><p>We help make sense of requirements, shape an appropriate digital solution, and carry it through implementation. A carefully chosen interaction matters. So do the architecture, the loading experience, and the next person who maintains the code.</p><p>We work from the problem outward, keeping the product’s purpose and the people who use it close to every decision.</p></div></section>
      <section className="page-principles-band"><div className="container"><div className="page-section-top"><div><SectionLabel>HOW WE WORK</SectionLabel><AnimatedText className="page-heading">Principles,<br />put into practice.</AnimatedText></div><p className="page-muted">A few simple ideas that guide<br />the way we approach a project.</p></div><div className="page-principles-grid">{principles.map(([title, text], index) => <article key={title}><span className="page-row-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section container"><div className="page-section-top"><div><SectionLabel>OUR TOOLBOX</SectionLabel><AnimatedText className="page-heading">Chosen for the job.</AnimatedText></div><p className="page-muted">The technology follows the problem.<br />Here are tools in our development toolkit.</p></div><div className="page-technology-list">{technologies.map((group) => <div key={group.category}><h3>{group.category}</h3><p>{group.items.join(' / ')}</p><Arrow diagonal size={20} /></div>)}</div></section>
      <PageCTA title="Let’s find the right approach." />
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero label="LET’S START A CONVERSATION" title="An idea worth" accent="building together." description="A new website, a better workflow, a product of your own. Tell us where you want to go, and let’s give it a direction." />
      <section className="container page-contact-layout"><aside className="page-contact-aside"><SectionLabel>YOUR NEXT CHAPTER</SectionLabel><h2>Good projects start<br />with good questions.</h2><p>Share as much as you know. A rough idea is a perfectly good place to begin.</p><div className="page-contact-steps"><div><span>01</span><p>Tell us about the idea and the people it’s for.</p></div><div><span>02</span><p>Outline the priorities, timeline, and what matters most.</p></div><div><span>03</span><p>Prepare a project brief to start the conversation.</p></div></div><div className="page-contact-note"><span className="page-note-dot" /><p><strong>Website preview</strong>This form saves your project inquiry to this website’s private demo inbox on the server. You can download a copy after submitting. No email is sent; email delivery can be connected when the company’s contact details are confirmed.</p></div></aside><div className="page-contact-form-panel"><ContactForm /></div></section>
      <section className="container page-contact-bottom"><h2>A little clarity goes a long way.</h2><p>No final specification needed. Start with the business challenge, an outline of the product, or the experience you want to improve.</p><a className="page-text-link" href="/services">Explore what we do <Arrow diagonal /></a></section>
    </>
  )
}

function LegalPage({ type }) {
  const privacy = type === 'privacy'
  return (
    <>
      <section className="container page-legal-hero"><SectionLabel>WEBSITE PREVIEW</SectionLabel><AnimatedText as="h1">{privacy ? 'Privacy notice' : 'Terms of use'}<span className="page-title-dot">.</span></AnimatedText><p>Draft information for this demonstration website.</p></section>
      <section className="container page-legal-layout"><aside><span>PREVIEW DRAFT</span><p>This notice describes the website as currently implemented. It should be reviewed and completed with verified business details before a public commercial launch.</p><a href="/contact" className="page-text-link">Project inquiries <Arrow diagonal /></a></aside><article className="page-legal-copy">{privacy ? <>
        <h2>1. About this preview</h2><p>This Nexwebglobal website is a demonstration implementation. Portfolio projects, products, interface records, and business values displayed within product previews are fictional examples.</p>
        <h2>2. Project inquiry information</h2><p>The project inquiry form collects your name, email address, optional company and budget, project type, and project description. Submitting the form sends these details to this website’s server and saves them in its private demo inbox. No email is sent.</p><p>You can download a copy after a successful submission. Please use sample information when evaluating this preview and avoid confidential or sensitive details.</p>
        <h2>3. Demo inbox and preferences</h2><p>Project inquiries are stored in a server-side file available to the website operator. Clearing your browser data does not remove a submitted inquiry. The operator must manage and delete these records on the server; retention and a verified contact channel need to be established before launch.</p><p>Product preview preferences are held in memory during your visit. The previews do not connect to real employee, financial, or customer records. This implementation does not install analytics or advertising cookies.</p>
        <h2>4. Hosting and external links</h2><p>The service used to host the website may process ordinary connection information required to deliver a page, such as an IP address and browser request details. The exact hosting provider and any additional operational arrangements should be documented before launch.</p><p>If you follow a link to an external website, that website’s own privacy terms apply.</p>
        <h2>5. Before a commercial launch</h2><p>This notice needs verified controller and contact information, confirmed hosting and service providers, retention practices, applicable privacy rights, and any analytics or form-processing details. These should reflect the actual production setup.</p>
      </> : <>
        <h2>1. About the website</h2><p>This website presents Nexwebglobal’s proposed service offering and a collection of fictional demonstration projects and SaaS product concepts. It is a preview intended to communicate a design and engineering direction.</p>
        <h2>2. Demonstration content</h2><p>Nova Commerce, FlowDesk, Orbit Finance, Pulse Mobile, Atlas HRMS, Studio North, and InsightBoard are demonstration concepts within this preview. Their interfaces and sample data do not represent completed client engagements, customer endorsements, or measured business results.</p><p>Interactive product previews illustrate interface behavior. They are not live commercial software services and should not be used to process actual business records.</p>
        <h2>3. Project inquiries</h2><p>The inquiry form saves a project brief to this website’s private server-side demo inbox and offers a downloadable copy. It does not send email, establish a contract, reserve project capacity, or confirm a price. A project requires a separate discussion and written agreement covering scope, responsibilities, fees, and delivery.</p>
        <h2>4. Use of the preview</h2><p>Please use this preview for evaluation and ordinary browsing. Do not submit confidential or sensitive information to its demonstration controls or attempt to interfere with the site’s operation.</p>
        <h2>5. Content and intellectual property</h2><p>The text, design, and demonstration materials are presented for this Nexwebglobal preview. Any third-party materials remain subject to their respective licenses. Rights and permitted use of final project deliverables should be defined in a separate agreement.</p>
        <h2>6. Before a commercial launch</h2><p>These draft terms require review and completion with the verified operating entity, contact details, applicable jurisdiction, production services, and any terms relevant to the actual business. They do not replace a tailored commercial agreement.</p>
      </>}<div className="page-legal-crosslink"><a href={privacy ? '/terms' : '/privacy'}>{privacy ? 'Read the preview terms' : 'Read the preview privacy notice'}<Arrow diagonal /></a></div></article></section>
    </>
  )
}

function NotFound() {
  return <section className="container page-not-found"><SectionLabel>404 / A DIFFERENT DIRECTION</SectionLabel><AnimatedText as="h1">A little<br /><span>off the map.</span></AnimatedText><p>This page isn’t here. There’s still plenty to explore.</p><div><Button href="/">Back to the studio</Button><Button href="/work" variant="outline">Explore our work</Button></div></section>
}

export default function InnerPages({ path }) {
  const normalized = (path || window.location.pathname).replace(/\/+$/, '') || '/'
  let content
  if (normalized === '/services') content = <ServicesPage />
  else if (normalized === '/work') content = <WorkPage />
  else if (normalized === '/products') content = <ProductsPage />
  else if (normalized === '/about') content = <AboutPage />
  else if (normalized === '/contact') content = <ContactPage />
  else if (normalized === '/privacy' || normalized === '/terms') content = <LegalPage type={normalized.slice(1)} />
  else {
    const service = services.find((item) => normalized === `/services/${item.slug}`)
    const project = projects.find((item) => normalized === `/work/${item.slug}`)
    const product = products.find((item) => normalized === `/products/${item.slug}`)
    if (service) content = <ServiceDetail service={service} />
    else if (project) content = <ProjectDetail project={project} />
    else if (product) content = <ProductDetail product={product} />
    else content = <NotFound />
  }
  return <div className="inner-page">{content}</div>
}
