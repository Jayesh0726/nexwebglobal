import AnimatedText from '../motion/AnimatedText.jsx'
import { Arrow, SectionLabel } from '../ui/index.jsx'
export default function ContactCTA() {
  return <section className="contact-cta" aria-labelledby="cta-title"><div className="container"><SectionLabel>Good things start with a conversation</SectionLabel><a href="/contact" className="cta-main" data-reveal><AnimatedText mode="characters" id="cta-title">Have an idea<br />worth <span>building?</span></AnimatedText><span className="cta-arrow"><Arrow size={58} /></span></a><div className="cta-bottom"><p>Tell us what you’re working on.<br />Let’s find the right way forward, together.</p><a href="/contact">Start a project <Arrow size={17} /></a></div></div></section>
}
