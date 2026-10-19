import { useEffect, useRef } from 'react'
import '../../styles/service-motion-icons.css'

// All mounted icons share one observer and one visibility listener. The DOM-only
// play state keeps animation bookkeeping outside the React render cycle.
const motionNodes = new Map()
let viewportObserver

function updateMotion(node, inViewport) {
  if (inViewport) node.dataset.motionReady = 'true'
  node.dataset.motion = inViewport && !document.hidden ? 'running' : 'paused'
}

function updateDocumentMotion() {
  motionNodes.forEach((inViewport, node) => updateMotion(node, inViewport))
}

function observeMotion(node) {
  if (!motionNodes.size) {
    document.addEventListener('visibilitychange', updateDocumentMotion)
    if (typeof IntersectionObserver !== 'undefined') {
      viewportObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!motionNodes.has(target)) return
          motionNodes.set(target, isIntersecting)
          updateMotion(target, isIntersecting)
        })
      }, { threshold: 0 })
    }
  }

  // Browsers without IntersectionObserver retain the complete, static artwork.
  motionNodes.set(node, false)
  viewportObserver?.observe(node)

  return () => {
    viewportObserver?.unobserve(node)
    motionNodes.delete(node)
    if (!motionNodes.size) {
      viewportObserver?.disconnect()
      viewportObserver = undefined
      document.removeEventListener('visibilitychange', updateDocumentMotion)
    }
  }
}

function WebsiteIcon() {
  return <>
    <rect className="smi-fill" x="29" y="33" width="87" height="65" rx="5" />
    <rect className="smi-outline smi-paper" x="23" y="27" width="87" height="65" rx="5" />
    <path className="smi-outline" d="M23 41h87" />
    <circle className="smi-accent-fill" cx="32" cy="34" r="1.7" />
    <circle className="smi-ink-fill" cx="39" cy="34" r="1.7" />
    <circle className="smi-ink-fill" cx="46" cy="34" r="1.7" />
    <g className="smi-animate smi-browser-hero">
      <rect className="smi-fill" x="32" y="49" width="28" height="33" rx="2" />
      <circle className="smi-accent-fill" cx="40" cy="56" r="2" />
      <path className="smi-outline smi-accent-stroke" d="m37 72 5-6 6 5 7-11" />
      <path className="smi-outline" d="M33 82h25" />
    </g>
    <path className="smi-outline smi-animate smi-browser-copy smi-browser-line-one" d="M70 52h27" />
    <path className="smi-outline smi-animate smi-browser-copy smi-browser-line-two" d="M70 60h20" />
    <path className="smi-outline smi-animate smi-browser-copy smi-browser-line-three" d="M70 68h24" />
    <rect className="smi-accent-fill smi-animate smi-browser-button" x="70" y="77" width="26" height="6" rx="3" />
    <circle className="smi-outline smi-accent-stroke smi-animate smi-browser-click smi-effect" cx="84" cy="80" r="6" />
    <g className="smi-animate smi-browser-cursor">
      <path className="smi-accent-fill smi-outline" d="m96 78 3 24 6-8 10-2Z" />
      <path className="smi-outline" d="m105 94 5 9" />
    </g>
  </>
}

function WebApplicationIcon() {
  return <>
    <rect className="smi-fill" x="30" y="31" width="87" height="69" rx="6" />
    <rect className="smi-outline smi-paper" x="24" y="25" width="87" height="69" rx="6" />
    <path className="smi-outline" d="M43 25v69M24 41h87M30 33h6M30 50h6M30 59h6M30 68h6" />
    <g className="smi-animate smi-dashboard-summary">
      <path className="smi-outline" d="M53 49h19M53 55h11" />
    </g>
    <path className="smi-outline" d="M53 83h45" />
    <rect className="smi-accent-fill smi-animate smi-bar smi-bar-one" x="57" y="70" width="7" height="12" rx="1" />
    <rect className="smi-fill smi-outline smi-animate smi-bar smi-bar-two" x="71" y="62" width="7" height="20" rx="1" />
    <rect className="smi-accent-fill smi-animate smi-bar smi-bar-three" x="85" y="53" width="7" height="29" rx="1" />
    <path className="smi-outline smi-animate smi-dashboard-trend" pathLength="100" d="m54 75 13-9 12 6 17-23" />
    <circle className="smi-accent-fill smi-animate smi-dashboard-point" cx="96" cy="49" r="2.5" />
    <g className="smi-animate smi-dashboard-refresh">
      <path className="smi-outline smi-accent-stroke" d="M102 30a4 4 0 1 0 1 5M102 27v4h-4" />
    </g>
    <g className="smi-animate smi-status">
      <circle className="smi-paper smi-outline" cx="109" cy="94" r="12" />
      <path className="smi-outline smi-accent-stroke smi-animate smi-dashboard-check" pathLength="100" d="m104 94 3 3 7-7" />
    </g>
  </>
}

function MobileApplicationIcon() {
  return <>
    <rect className="smi-fill" x="49" y="23" width="49" height="94" rx="9" />
    <rect className="smi-outline smi-paper" x="43" y="17" width="49" height="94" rx="9" />
    <path className="smi-outline" d="M58 23h19M51 33h33v58H51z" />
    <g className="smi-animate smi-mobile-content">
      <g className="smi-animate smi-mobile-card">
        <rect className="smi-fill" x="56" y="41" width="23" height="14" rx="2" />
        <path className="smi-outline smi-accent-stroke" d="m60 49 4-3 4 3 6-4" />
      </g>
      <path className="smi-outline" d="M56 64h22M56 71h15M56 78h20" />
    </g>
    <rect className="smi-accent-fill smi-animate smi-mobile-swipe" x="61" y="85" width="13" height="2" rx="1" />
    <circle className="smi-outline smi-accent-stroke smi-animate smi-mobile-tap smi-effect" cx="73" cy="80" r="6" />
    <circle className="smi-accent-fill" cx="67.5" cy="101" r="2.5" />
    <g className="smi-animate smi-notification">
      <path className="smi-fill" d="M88 45h23a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H95l-7 6v-6a5 5 0 0 1-5-5V50a5 5 0 0 1 5-5Z" />
      <path className="smi-outline smi-paper" d="M83 40h23a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H90l-7 6v-6a5 5 0 0 1-5-5V45a5 5 0 0 1 5-5Z" />
      <path className="smi-outline smi-accent-stroke smi-animate smi-mobile-check" pathLength="100" d="m87 53 5 5 10-10" />
    </g>
  </>
}

function SaasIcon() {
  return <>
    <path className="smi-outline smi-connectors" d="M68 59v16M34 89V75h68v14M68 75v14" />
    <g className="smi-animate smi-saas-cloud">
      <path className="smi-fill" d="M46 65a15 15 0 0 1-2-30 24 24 0 0 1 45-5 18 18 0 1 1 10 35Z" />
      <path className="smi-outline smi-paper" d="M40 59a15 15 0 0 1-2-30 24 24 0 0 1 45-5 18 18 0 1 1 10 35Z" />
      <g className="smi-animate smi-saas-stack">
        <path className="smi-fill smi-outline smi-accent-stroke" d="m55 38 13-7 13 7-13 7Z" />
        <path className="smi-outline smi-accent-stroke" d="m55 45 13 7 13-7m-26 7 13 7 13-7" />
      </g>
    </g>
    <circle className="smi-accent-fill smi-effect smi-animate smi-saas-packet-left" cx="68" cy="64" r="3" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-saas-packet-center" cx="68" cy="64" r="3" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-saas-packet-right" cx="68" cy="64" r="3" />
    <rect className="smi-outline smi-paper" x="23" y="89" width="22" height="18" rx="3" />
    <rect className="smi-outline smi-paper" x="57" y="89" width="22" height="18" rx="3" />
    <rect className="smi-outline smi-paper" x="91" y="89" width="22" height="18" rx="3" />
    <path className="smi-outline smi-guide" d="M29 112h10M63 112h10M97 112h10" />
    <circle className="smi-accent-fill smi-animate smi-client-one" cx="34" cy="98" r="3" />
    <circle className="smi-accent-fill smi-animate smi-client-two" cx="68" cy="98" r="3" />
    <circle className="smi-accent-fill smi-animate smi-client-three" cx="102" cy="98" r="3" />
  </>
}

function DesignIcon() {
  return <>
    <rect className="smi-fill" x="37" y="33" width="76" height="67" rx="2" />
    <path className="smi-outline smi-paper" d="M31 27h76v67H31z" />
    <path className="smi-outline" d="M31 41h76M58 41v53M38 34h10M65 81h34" />
    <g className="smi-animate smi-design-handle-left">
      <path className="smi-outline smi-guide" d="m42 78 6-13" />
      <circle className="smi-paper smi-outline" cx="48" cy="65" r="2.5" />
    </g>
    <g className="smi-animate smi-design-handle-right">
      <path className="smi-outline smi-guide" d="M92 61l8-11" />
      <circle className="smi-paper smi-outline" cx="100" cy="50" r="2.5" />
    </g>
    <path className="smi-outline smi-accent-stroke smi-animate smi-design-curve" pathLength="100" d="M42 78c12-3 7-21 21-21s13 18 29 4" />
    <circle className="smi-accent-fill" cx="42" cy="78" r="2.7" />
    <circle className="smi-accent-fill" cx="92" cy="61" r="2.7" />
    <circle className="smi-outline smi-accent-stroke smi-effect smi-animate smi-design-click" cx="92" cy="61" r="7" />
    <path className="smi-paper smi-outline" d="M27 23h8v8h-8zM103 23h8v8h-8zM27 90h8v8h-8zM103 90h8v8h-8z" />
    <g className="smi-animate smi-design-cursor">
      <path className="smi-accent-fill smi-outline" d="m94 81 2 24 7-8 10-3Z" />
      <path className="smi-outline" d="m103 97 6 9" />
    </g>
  </>
}

function AiWorkflowIcon() {
  return <>
    <path className="smi-outline" d="M37 62h14M95 62h14M73 40V29M73 84v12" />
    <path className="smi-outline smi-guide" d="M28 47V31h28M116 77v18H91" />
    <rect className="smi-fill smi-outline smi-accent-stroke smi-effect smi-animate smi-ai-chip-glow" x="47" y="36" width="52" height="52" rx="13" />
    <rect className="smi-fill" x="57" y="46" width="44" height="44" rx="9" />
    <rect className="smi-outline smi-paper" x="51" y="40" width="44" height="44" rx="9" />
    <path className="smi-outline" d="M61 35v5M73 35v5M85 35v5M61 84v5M85 84v5M46 50h5M46 74h5M95 50h5M95 74h5" />
    <path className="smi-outline smi-accent-stroke smi-animate smi-spark" d="m73 50 3.5 8.5L85 62l-8.5 3.5L73 74l-3.5-8.5L61 62l8.5-3.5Z" />
    <rect className="smi-outline smi-paper" x="15" y="51" width="22" height="22" rx="5" />
    <path className="smi-outline" d="M22 59h8M22 65h5" />
    <rect className="smi-outline smi-accent-stroke smi-effect smi-animate smi-ai-output-ring" x="106" y="48" width="28" height="28" rx="8" />
    <rect className="smi-outline smi-paper" x="109" y="51" width="22" height="22" rx="5" />
    <path className="smi-outline smi-accent-stroke smi-animate smi-ai-output-check" pathLength="100" d="m115 62 3 3 6-7" />
    <circle className="smi-outline smi-paper" cx="73" cy="23" r="6" />
    <circle className="smi-outline smi-paper" cx="73" cy="102" r="6" />
    <circle className="smi-accent-fill smi-animate smi-packet-in" cx="41" cy="62" r="2.7" />
    <circle className="smi-accent-fill smi-animate smi-packet-out" cx="99" cy="62" r="2.7" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-ai-packet-top" cx="73" cy="32" r="3" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-ai-packet-bottom" cx="73" cy="89" r="3" />
  </>
}

function CloudDeploymentIcon() {
  return <>
    <g className="smi-animate smi-cloud-body">
      <path className="smi-fill" d="M43 65a14 14 0 0 1-1-28 24 24 0 0 1 44-7 17 17 0 1 1 9 35Z" />
      <path className="smi-outline smi-paper" d="M37 59a14 14 0 0 1-1-28 24 24 0 0 1 44-7 17 17 0 1 1 9 35" />
      <path className="smi-outline" d="M37 59h17M89 59h-5" />
    </g>
    <rect className="smi-fill" x="42" y="83" width="66" height="27" rx="4" />
    <rect className="smi-outline smi-paper" x="36" y="77" width="66" height="27" rx="4" />
    <path className="smi-outline" d="M36 90h66M44 83h15M44 97h15" />
    <circle className="smi-ink-fill" cx="86" cy="83" r="1.5" />
    <circle className="smi-accent-fill smi-animate smi-server-light" cx="94" cy="97" r="2" />
    <circle className="smi-outline smi-accent-stroke smi-effect smi-animate smi-cloud-upload-ring" cx="70" cy="45" r="12" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-cloud-packet-one" cx="70" cy="74" r="3" />
    <circle className="smi-accent-fill smi-effect smi-animate smi-cloud-packet-two" cx="70" cy="74" r="3" />
    <g className="smi-animate smi-upload">
      <path className="smi-outline smi-accent-stroke" d="M70 71V43m-9 9 9-9 9 9" />
      <path className="smi-outline smi-accent-stroke smi-upload-trail" d="M70 77v4" />
    </g>
    <g className="smi-animate smi-cloud-success">
      <circle className="smi-paper smi-outline" cx="109" cy="36" r="11" />
      <path className="smi-outline smi-accent-stroke smi-animate smi-cloud-check" pathLength="100" d="m104 36 3 3 6-7" />
    </g>
  </>
}

const scenes = {
  'website-development': WebsiteIcon,
  'web-applications': WebApplicationIcon,
  'mobile-applications': MobileApplicationIcon,
  'saas-development': SaasIcon,
  'ui-ux-design': DesignIcon,
  'ai-automation': AiWorkflowIcon,
  'cloud-devops': CloudDeploymentIcon,
}

export default function ServiceMotionIcon({ service, className = '' }) {
  const iconRef = useRef(null)
  const Scene = scenes[service] || WebsiteIcon

  useEffect(() => observeMotion(iconRef.current), [])

  return <svg ref={iconRef} className={`service-motion-icon ${className}`.trim()} data-service={service} data-motion="paused" viewBox="0 0 144 128" width="124" height="124" fill="none" aria-hidden="true" focusable="false"><g className="smi-animate smi-scene"><Scene /></g></svg>
}
