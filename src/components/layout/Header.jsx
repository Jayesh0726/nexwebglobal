import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Arrow, Logo } from '../ui/index.jsx'
import NavIcon from '../ui/NavIcon.jsx'
import '../../styles/navbar.css'

const links = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Services', href: '/services', icon: 'code' },
  { label: 'Our work', href: '/work', icon: 'layers' },
  { label: 'Products', href: '/products', icon: 'grid' },
  { label: 'Studio', href: '/about', icon: 'orbit' },
]

export default function Header({ path, onMenuChange }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const menu = useRef(null)
  const toggle = useRef(null)
  const activeIndex = links.findIndex(({ href }) => href === '/' ? path === '/' : path.startsWith(href))
  const highlighted = hovered ?? activeIndex

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24)
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])

  useEffect(() => {
    if (!open) return
    onMenuChange?.(true)
    const previousBody = document.body.style.overflow
    const previousRoot = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const background = [...document.querySelectorAll('main, .site-footer')].map(element => ({ element, inert: element.inert }))
    background.forEach(({ element }) => { element.inert = true })
    const items = () => [...menu.current.querySelectorAll('a, button')]
    items()[0]?.focus({ preventScroll: true })
    const keydown = event => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus({ preventScroll: true }) }
      if (event.key === 'Tab') {
        const all = [toggle.current, ...items()]
        if (event.shiftKey && document.activeElement === all[0]) { event.preventDefault(); all.at(-1).focus() }
        if (!event.shiftKey && document.activeElement === all.at(-1)) { event.preventDefault(); all[0].focus() }
      }
    }
    const resize = () => { if (window.innerWidth > 1120) setOpen(false) }
    document.addEventListener('keydown', keydown)
    window.addEventListener('resize', resize)
    let context
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      context = gsap.context(() => {
        gsap.from(menu.current, { opacity: 0, y: -12, scale: 0.985, duration: 0.4, ease: 'power3.out' })
        gsap.from('.mobile-v2-link', { y: 22, opacity: 0, stagger: 0.045, duration: 0.5, delay: 0.08, ease: 'power3.out', clearProps: 'all' })
      }, menu)
    }
    return () => {
      context?.revert()
      document.body.style.overflow = previousBody
      document.documentElement.style.overflow = previousRoot
      background.forEach(({ element, inert }) => { element.inert = inert })
      document.removeEventListener('keydown', keydown)
      window.removeEventListener('resize', resize)
      onMenuChange?.(false)
    }
  }, [open, onMenuChange])

  const closeMenu = () => { setOpen(false); toggle.current?.focus({ preventScroll: true }) }
  return <header className={`site-header header-v2 ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}>
    <div className="container header-v2-shell">
      <div className="header-v2-brand" inert={open}><Logo /></div>
      <nav className="nav-segments" aria-label="Main navigation" style={{ '--segment-index': Math.max(0, highlighted) }} onMouseLeave={() => setHovered(null)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null) }}>
        <span className={`nav-segment-light ${highlighted < 0 ? 'is-inactive' : ''}`} aria-hidden="true" />
        {links.map(({ label, href, icon }, index) => <a key={href} href={href} className={`nav-segment ${highlighted === index ? 'is-highlighted' : ''}`} aria-current={activeIndex === index ? (path === href ? 'page' : 'location') : undefined} onMouseEnter={() => setHovered(index)} onFocus={() => setHovered(index)}><NavIcon name={icon} size={18} /><span>{label}</span></a>)}
      </nav>
      <a className="nav-project" href="/contact" inert={open}><span>Start a project</span><span className="nav-project-arrow"><Arrow size={17} /></span></a>
      <button ref={toggle} className="nav-menu-toggle" aria-expanded={open} aria-controls={open ? 'mobile-nav' : undefined} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><span className="nav-menu-label">{open ? 'Close' : 'Menu'}</span><span className="nav-menu-lines" aria-hidden="true"><i /><i /></span></button>
    </div>
    {open && <div className="mobile-v2-overlay" data-lenis-prevent>
      <button className="mobile-v2-backdrop" aria-hidden="true" tabIndex={-1} onClick={closeMenu} />
      <nav id="mobile-nav" ref={menu} className="mobile-v2-panel" aria-label="Mobile navigation">
        <div className="mobile-v2-heading"><span className="nav-status-dot" />A little exploration.<span>NEX / MENU</span></div>
        <div className="mobile-v2-links">{links.map(({ label, href, icon }, index) => <a key={href} href={href} className={`mobile-v2-link ${activeIndex === index ? 'is-active' : ''}`} aria-current={activeIndex === index ? 'location' : undefined}><span className="mobile-v2-icon"><NavIcon name={icon} size={22} /></span><span>{label}</span><small>0{index + 1}</small><Arrow size={22} /></a>)}</div>
        <a className="mobile-v2-project" href="/contact"><span>Let’s build something.</span><Arrow size={22} /></a>
        <div className="mobile-v2-bottom"><p>Thoughtful design.<br />Powerful engineering.</p><span className="mobile-v2-stamp" aria-hidden="true">N↗</span></div>
      </nav>
    </div>}
  </header>
}
