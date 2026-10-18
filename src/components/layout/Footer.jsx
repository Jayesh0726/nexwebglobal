import { Arrow, Logo } from '../ui/index.jsx'
import '../../styles/footer.css'

const exploreLinks = [
  ['Our services', '/services'],
  ['Selected work', '/work'],
  ['Our products', '/products'],
  ['The studio', '/about'],
]

const expertiseLinks = [
  ['Websites', '/services/website-development'],
  ['Web applications', '/services/web-applications'],
  ['Mobile applications', '/services/mobile-applications'],
  ['SaaS engineering', '/services/saas-development'],
]

function FooterLink({ href, children }) {
  return <a className="footer-v2-link" href={href}>
    <span className="footer-v2-link-window">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
    <Arrow size={13} />
  </a>
}

export default function Footer() {
  return <footer className="site-footer footer-v2">
    <div className="container">
      <div className="footer-v2-topline" data-footer-reveal>
        <span className="footer-v2-eyebrow"><i aria-hidden="true" />A good place to begin</span>
        <a href="#top" className="footer-v2-top-link">Back to top <Arrow size={15} /></a>
      </div>

      <div className="footer-v2-intro">
        <div data-footer-reveal>
          <a href="/contact" className="footer-v2-invitation">
            <h2>Let’s make<br />the next <span>move.</span></h2>
            <span className="footer-v2-cta-arrow"><Arrow size={35} /></span>
          </a>
        </div>
        <div className="footer-v2-aside" data-footer-reveal>
          <div className="footer-v2-orbit" aria-hidden="true">
            <span className="footer-v2-orbit-ring" />
            <span className="footer-v2-orbit-ring" />
            <span className="footer-v2-orbit-ring" />
            <span className="footer-v2-orbit-center">✳</span>
          </div>
          <p>Ambitious ideas. Thoughtful design.<br />A little momentum goes a long way.</p>
        </div>
      </div>

      <div className="footer-v2-directory" data-footer-reveal>
        <div className="footer-v2-studio">
          <Logo light />
          <p>Independent thinking.<br />Connected experiences.</p>
          <a className="footer-v2-availability" href="/contact"><span aria-hidden="true" />Open to conversations <Arrow size={14} /></a>
        </div>
        <nav className="footer-v2-column" aria-label="Footer explore">
          <h3>Explore <span>/ 01</span></h3>
          {exploreLinks.map(([label, href]) => <FooterLink key={href} href={href}>{label}</FooterLink>)}
        </nav>
        <nav className="footer-v2-column" aria-label="Footer expertise">
          <h3>What we do <span>/ 02</span></h3>
          {expertiseLinks.map(([label, href]) => <FooterLink key={href} href={href}>{label}</FooterLink>)}
        </nav>
        <div className="footer-v2-project">
          <span className="footer-v2-project-label">Something in mind?</span>
          <p>Big idea or early spark,<br />let’s see where it can go.</p>
          <a href="/contact" className="footer-v2-project-link">Start a conversation <Arrow size={17} /></a>
        </div>
      </div>

      <div className="footer-v2-wordmark-window" aria-hidden="true">
        <div className="footer-v2-wordmark" data-footer-wordmark>nexwebglobal<span>✳</span></div>
      </div>

      <div className="footer-v2-bottom">
        <span>© {new Date().getFullYear()} Nexwebglobal.</span>
        <span className="footer-v2-signoff">Made with intention. Moving forward.</span>
        <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
      </div>
    </div>
  </footer>
}
