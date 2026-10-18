import AnimatedText from '../motion/AnimatedText.jsx'
import { useState } from 'react'
import { AccordionPanel, AccordionIcon } from '../ui/Accordion.jsx'
import { faqs } from '../../data/faqs.js'
import { Arrow, SectionLabel } from '../ui/index.jsx'
export default function FAQSection() {
  const [open, setOpen] = useState(0)
  return <section className="faq-home section" aria-labelledby="faq-title"><div className="container faq-layout"><div data-reveal><SectionLabel number="08">A few good questions</SectionLabel><AnimatedText id="faq-title">Good things<br />start with clarity.</AnimatedText><p>Have something else on your mind?</p><a className="text-link" href="/contact">Let’s talk it through <Arrow size={16} /></a></div><div className="faq-list" data-reveal>{faqs.map((faq, i) => <article className={`faq-item ${open === i ? 'is-open' : ''}`} key={faq.question}><h3><button aria-expanded={open === i} aria-controls={`faq-panel-${i}`} id={`faq-button-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{faq.question}<AccordionIcon open={open === i} /></button></h3><AccordionPanel id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} open={open === i} contentClassName="faq-answer"><p>{faq.answer}</p></AccordionPanel></article>)}</div></div></section>
}
