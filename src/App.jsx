import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './components/home/Home.jsx'
import InnerPages from './pages/InnerPages.jsx'
import { getPageMeta } from './data/metadata.js'
import useSiteMotion from './hooks/useSiteMotion.js'
import './styles/motion.css'

gsap.registerPlugin(ScrollTrigger)

export default function App({ path = typeof window !== 'undefined' ? window.location.pathname : '/' }) {
  const scope = useRef(null)
  const smoothScroll = useRef(null)
  const handleMenuChange = useCallback((isOpen) => {
    if (isOpen) smoothScroll.current?.stop()
    else smoothScroll.current?.start()
  }, [])
  const normalizedPath = path.replace(/\/+$/, '') || '/'
  const notFound = getPageMeta(normalizedPath).status === 404

  useEffect(() => {
    const meta = getPageMeta(normalizedPath)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true })
    smoothScroll.current = lenis
    const updateLenis = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(updateLenis)
    let active = true
    let anchorFrame
    document.fonts.ready.then(() => {
      if (!active || !window.location.hash) return
      anchorFrame = window.requestAnimationFrame(() => {
        let id
        try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
        const target = document.getElementById(id)
        if (target) lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - 100, { immediate: true })
      })
    })
    const preferenceChange = () => { if (reduced.matches) lenis.destroy() }
    reduced.addEventListener('change', preferenceChange)
    return () => {
      active = false
      window.cancelAnimationFrame(anchorFrame)
      reduced.removeEventListener('change', preferenceChange)
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      if (smoothScroll.current === lenis) smoothScroll.current = null
    }
  }, [normalizedPath])

  useSiteMotion(scope)

  return <div ref={scope} id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header path={notFound ? '/404' : normalizedPath} onMenuChange={handleMenuChange} />
    <main id="main">{normalizedPath === '/' ? <Home /> : <InnerPages path={normalizedPath} />}</main>
    <Footer />
  </div>
}
