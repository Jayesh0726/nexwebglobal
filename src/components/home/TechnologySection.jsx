import AnimatedText from '../motion/AnimatedText.jsx'
import { technologies } from '../../data/technologies.js'
import { SectionLabel } from '../ui/index.jsx'
export default function TechnologySection() {
  return <section className="technology-home section" aria-labelledby="tech-title"><div className="container technology-layout"><div data-reveal><SectionLabel number="06">Behind the experience</SectionLabel><AnimatedText id="tech-title">The right tools.<br /><span className="muted">For the right <br />problem.</span></AnimatedText><p>Technology is a means to an outcome. We choose a stack around the product — its people, its purpose, and its next stage.</p><span className="technology-note">AN ILLUSTRATIVE ENGINEERING TOOLKIT</span></div><div className="tech-list" data-reveal>{technologies.map((group, i) => <div className="tech-row" key={group.category}><span>0{i + 1}</span><div><h3>{group.category}</h3><p>{group.items.map(item => <span key={item}>{item}</span>)}</p></div><span className="tech-glyph" aria-hidden="true">{['⌘', '⌥', '▧', '◫', '⤴'][i]}</span></div>)}</div></div></section>
}
