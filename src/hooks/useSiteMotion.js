import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function useSiteMotion(scope) {
  useGSAP((context, contextSafe) => {
    const root = scope.current
    if (!root) return
    const select = (selector) => Array.from(root.querySelectorAll(selector))
    const media = gsap.matchMedia()
    let active = true

    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 768px)',
    }, ({ conditions }) => {
      if (!conditions.motion) return
      const cleanups = []
      const cleanup = () => cleanups.forEach((dispose) => dispose())

      const heroElements = select('.hero-reveal').filter((element) => !element.matches('[data-text-reveal]'))
      if (heroElements.length) {
        gsap.from(heroElements, { y: 28, autoAlpha: 0, stagger: 0.11, duration: 0.95, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity,visibility' })
      }

      select('[data-text-reveal]').forEach((heading) => {
        const characters = heading.dataset.textReveal === 'characters'
        const words = Array.from(heading.querySelectorAll(characters ? '.motion-char' : '.motion-word'))
        if (!words.length) return
        const hero = Boolean(heading.closest('.home-hero, .page-hero'))
        gsap.from(words, {
          yPercent: 112,
          rotation: characters ? 3 : 1.2,
          autoAlpha: 0,
          duration: characters ? 0.75 : 0.95,
          stagger: { each: characters ? 0.012 : 0.045, amount: characters ? Math.min(words.length * 0.012, 0.55) : Math.min(words.length * 0.045, 0.55) },
          ease: 'power3.out',
          delay: hero ? 0.16 : 0,
          scrollTrigger: hero ? undefined : { trigger: heading, start: 'top 90%', once: true },
          clearProps: 'transform,opacity,visibility',
        })
      })

      // A heading owns its word animation. Reveal its siblings separately so
      // a parent fade never obscures the staggered typography.
      const revealTargets = new Set()
      select('[data-reveal], .page-project-card').forEach((element) => {
        if (element.matches('[data-text-reveal]') || element.closest('[data-footer-reveal]')) return
        if (element.querySelector('[data-text-reveal]')) {
          Array.from(element.children).forEach((child) => {
            if (!child.matches('[data-text-reveal], .eyebrow') && !child.querySelector('[data-text-reveal]')) revealTargets.add(child)
          })
        } else if (!element.matches('.hero-reveal')) {
          revealTargets.add(element)
        }
      })
      revealTargets.forEach((element) => {
        const opacityOnly = element.matches('.cta-arrow')
        gsap.from(element, { ...(opacityOnly ? {} : { y: 26 }), autoAlpha: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 91%', once: true }, clearProps: opacityOnly ? 'opacity,visibility' : 'transform,opacity,visibility' })
      })

      select('main .eyebrow').filter((label) => !label.closest('.hero-reveal')).forEach((label) => {
        gsap.from(label, { y: 12, opacity: 0, duration: 0.65, ease: 'power2.out', scrollTrigger: { trigger: label, start: 'top 94%', once: true }, clearProps: 'transform,opacity' })
      })

      select('.work-card .project-visual, .page-project-card .project-visual').forEach((visual) => {
        gsap.fromTo(visual,
          { clipPath: 'inset(9% 0 9% 0 round 5px)' },
          { clipPath: 'inset(0% 0 0% 0 round 5px)', duration: 1.15, ease: 'power3.out', scrollTrigger: { trigger: visual, start: 'top 92%', once: true }, clearProps: 'clipPath' },
        )
      })

      const underline = root.querySelector('.hero-move svg path')
      if (underline) {
        const length = underline.getTotalLength()
        gsap.fromTo(underline, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.9, delay: 0.7, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' })
      }

      const progress = root.querySelector('.process-progress')
      if (progress) gsap.from(progress, { scaleX: 0, transformOrigin: 'left center', ease: 'none', scrollTrigger: { trigger: root.querySelector('.process-grid'), start: 'top 79%', end: 'bottom 56%', scrub: 0.6 } })

      select('[data-footer-reveal]').forEach((element, index) => {
        gsap.from(element, { y: 30, opacity: 0, duration: 0.85, delay: Math.min(index * 0.035, 0.14), ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 96%', once: true }, clearProps: 'transform,opacity' })
      })
      select('[data-footer-wordmark]').forEach((wordmark) => {
        gsap.from(wordmark, { yPercent: 22, clipPath: 'inset(0 0 70% 0)', opacity: 0.35, duration: 1.25, ease: 'power3.out', scrollTrigger: { trigger: wordmark, start: 'top 99%', once: true }, clearProps: 'transform,clipPath,opacity' })
      })

      const footerOrbit = root.querySelector('.footer-v2-orbit')
      if (footerOrbit) {
        const previousPlayState = footerOrbit.style.getPropertyValue('--footer-orbit-play')
        const previousPriority = footerOrbit.style.getPropertyPriority('--footer-orbit-play')
        const orbitLoops = []
        const particlePositions = new Map()
        const orbitPaths = []

        footerOrbit.querySelectorAll('[data-footer-orbit-track]').forEach((track) => {
          const path = track.querySelector('.footer-v2-orbit-path')
          const length = path.getTotalLength()
          const direction = Number(track.dataset.direction)
          const phase = { value: Number(track.dataset.phase) }
          const particles = Array.from(track.querySelectorAll('[data-footer-orbit-particle]'))
          orbitPaths.push(path)
          particles.forEach((particle) => particlePositions.set(particle, particle.getAttribute('transform')))
          const positionParticles = () => particles.forEach((particle) => {
            const trail = Number(particle.dataset.footerOrbitParticle)
            const progress = ((phase.value - direction * trail * .014) % 1 + 1) % 1
            const point = path.getPointAtLength(progress * length)
            particle.setAttribute('transform', `translate(${point.x} ${point.y})`)
          })
          positionParticles()
          orbitLoops.push(gsap.to(phase, {
            value: phase.value + direction,
            duration: Number(track.dataset.duration),
            repeat: -1,
            ease: 'none',
            paused: true,
            onUpdate: positionParticles,
          }))
        })
        const orbitDraw = gsap.fromTo(orbitPaths,
          { strokeDasharray: (_, path) => path.getTotalLength(), strokeDashoffset: (_, path) => path.getTotalLength() },
          { strokeDashoffset: 0, duration: 1.5, stagger: .16, ease: 'power2.out', paused: true },
        )

        let visible = false
        const updateFooterOrbit = () => {
          const playing = Boolean(visible && !document.hidden && footerOrbit.getClientRects().length)
          footerOrbit.style.setProperty('--footer-orbit-play', playing ? 'running' : 'paused')
          orbitLoops.forEach((loop) => { if (playing) loop.resume(); else loop.pause() })
          if (playing) orbitDraw.resume()
          else orbitDraw.pause()
        }
        footerOrbit.style.setProperty('--footer-orbit-play', 'paused')
        ScrollTrigger.create({
          trigger: footerOrbit,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => { visible = isActive; updateFooterOrbit() },
          onRefresh: ({ isActive }) => { visible = isActive; updateFooterOrbit() },
        })
        document.addEventListener('visibilitychange', updateFooterOrbit)
        cleanups.push(() => {
          document.removeEventListener('visibilitychange', updateFooterOrbit)
          orbitLoops.forEach((loop) => loop.kill())
          orbitDraw.kill()
          particlePositions.forEach((position, particle) => particle.setAttribute('transform', position))
          if (previousPlayState) footerOrbit.style.setProperty('--footer-orbit-play', previousPlayState, previousPriority)
          else footerOrbit.style.removeProperty('--footer-orbit-play')
        })
      }

      if (!conditions.desktop) return cleanup

      const heroImage = root.querySelector('.hero-art img')
      if (heroImage) gsap.to(heroImage, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: root.querySelector('.hero-art'), start: 'top bottom', end: 'bottom top', scrub: 1.2 } })

      // Only the decorative project artwork drifts; the interactive product
      // dashboards and their controls remain stationary.
      select('.work-card .project-visual img, .page-project-card .project-visual img').forEach((image) => {
        gsap.fromTo(image, { yPercent: -3, scale: 1.06 }, { yPercent: 3, scale: 1.06, ease: 'none', scrollTrigger: { trigger: image.closest('.project-visual'), start: 'top bottom', end: 'bottom top', scrub: 1.3 } })
      })

      const decoration = root.querySelector('.engineering-visual')
      if (!decoration) return cleanup
      const loops = []
      decoration.querySelectorAll('.engineering-node').forEach((node, index) => {
        loops.push(gsap.to(node, { y: index % 2 ? 8 : -9, duration: 3.2 + index * 0.6, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true }))
      })
      decoration.querySelectorAll('.engineering-orbit').forEach((orbit, index) => {
        loops.push(gsap.to(orbit, { rotation: index % 2 ? '-=360' : '+=360', duration: 58 + index * 13, ease: 'none', repeat: -1, paused: true }))
      })
      let visible = false
      const updateLoops = () => loops.forEach((loop) => { if (visible && !document.hidden) loop.resume(); else loop.pause() })
      ScrollTrigger.create({
        trigger: decoration,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => { visible = isActive; updateLoops() },
      })
      document.addEventListener('visibilitychange', updateLoops)
      cleanups.push(() => { document.removeEventListener('visibilitychange', updateLoops); loops.forEach((loop) => loop.kill()) })
      return cleanup
    })

    const refresh = contextSafe(() => { if (active) ScrollTrigger.refresh() })
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh, { once: true })

    return () => {
      active = false
      media.revert()
      window.removeEventListener('load', refresh)
    }
  }, { scope })
}
