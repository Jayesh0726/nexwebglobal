import AnimatedText from '../motion/AnimatedText.jsx'
import { useState } from 'react'
import { AccordionPanel, AccordionIcon } from '../ui/Accordion.jsx'
import { services } from '../../data/services.js'
import { Arrow, SectionLabel } from '../ui/index.jsx'
import ProjectVisual from '../portfolio/ProjectVisual.jsx'
const visuals = ['commerce', 'flowdesk', 'mobile', 'hrms', 'studio', 'analytics', 'finance']
export default function ServicesSection() {
  const [active, setActive] = useState(0)
  const [selectedVisual, setSelectedVisual] = useState(0)
  const toggleService = index => {
    setActive(current => current === index ? -1 : index)
    setSelectedVisual(index)
  }
  return <section className="services-home section" id="services" aria-labelledby="services-title"><div className="container"><div className="section-top" data-reveal><SectionLabel number="02">What we do</SectionLabel></div><div className="section-heading-row" data-reveal><AnimatedText id="services-title">From what if.<br />To what’s next.</AnimatedText><p>Design, build, and go beyond.<br />The expertise to bring your vision to life.</p></div><div className="services-layout"><div className="service-visual-wrap" data-reveal><ProjectVisual key={selectedVisual} type={visuals[selectedVisual]} compact /><div className="service-visual-meta"><span>CONNECTED EXPERTISE</span><span>0{selectedVisual + 1} / 07</span></div></div><div className="service-list" data-reveal>{services.map((service, i) => <div className={`service-row ${active === i ? 'is-active' : ''}`} key={service.slug}><button id={`service-trigger-${i}`} aria-expanded={active === i} aria-controls={`service-description-${i}`} onClick={() => toggleService(i)}><span className="service-index">0{i + 1}</span><span>{service.shortTitle || service.title}</span><AccordionIcon open={active === i} className="service-toggle" /></button><AccordionPanel id={`service-description-${i}`} role="region" aria-labelledby={`service-trigger-${i}`} open={active === i} contentClassName="service-description"><p>{service.description}</p><a href={`/services/${service.slug}`}>Explore service <Arrow size={14} /></a></AccordionPanel></div>)}</div></div></div></section>
}
