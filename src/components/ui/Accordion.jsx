import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../../styles/accordion.css'

let refreshFrame
function refreshScrollPositions() {
  window.cancelAnimationFrame(refreshFrame)
  refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
}

export function AccordionPanel({ open, children, className = '', contentClassName = '', ...props }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) refreshScrollPositions()
  }, [open])

  return <div {...props} className={`accordion-panel ${className}`.trim()} data-open={open} aria-hidden={!open} inert={!open} onTransitionEnd={event => {
    if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows') refreshScrollPositions()
  }}>
    <div className="accordion-panel__clip"><div className={`accordion-panel__content ${contentClassName}`.trim()}>{children}</div></div>
  </div>
}

export function AccordionIcon({ open, className = '' }) {
  return <span className={`accordion-icon ${className}`.trim()} data-open={open} aria-hidden="true" />
}
