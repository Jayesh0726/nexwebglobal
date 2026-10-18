import AnimatedText from '../motion/AnimatedText.jsx'
import { projects } from '../../data/projects.js'
import ProjectVisual from '../portfolio/ProjectVisual.jsx'
import { Arrow, SectionLabel } from '../ui/index.jsx'
export default function SelectedWorkSection() {
  return <section className="work-home section container" id="work" aria-labelledby="work-title"><SectionLabel number="03">Selected explorations</SectionLabel><div className="section-heading-row" data-reveal><AnimatedText id="work-title">Ideas made<br /><span className="muted">tangible.</span></AnimatedText><div><p>A glimpse of what we can build together.</p><a className="text-link" href="/work">Explore all work <Arrow size={15} /></a></div></div><div className="work-grid">{projects.map((project, i) => <a className={`work-card work-card-${i + 1}`} href={`/work/${project.slug}`} key={project.slug} data-reveal><ProjectVisual type={project.visual} /><div className="work-card-meta"><div><span className="project-category">{project.category} <span>/ CONCEPT</span></span><h3>{project.title}</h3></div><span className="project-arrow"><Arrow size={21} /></span></div></a>)}</div><p className="concept-note"><span />A space for possibilities. All projects shown are fictional concepts created to demonstrate our capabilities.</p></section>
}
