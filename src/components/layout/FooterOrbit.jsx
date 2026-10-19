const tracks = [
  { rx: 72, ry: 72, rotation: 0, phase: .08, duration: 12, direction: 1 },
  { rx: 29, ry: 72, rotation: 60, phase: .42, duration: 9, direction: -1 },
  { rx: 29, ry: 72, rotation: -60, phase: .72, duration: 10.5, direction: 1 },
]

function staticPoint(track, trail = 0) {
  const angle = (track.phase - track.direction * trail * .014) * Math.PI * 2
  return `translate(${80 + Math.cos(angle) * track.rx} ${80 + Math.sin(angle) * track.ry})`
}

export default function FooterOrbit() {
  return <svg className="footer-v2-orbit" viewBox="0 0 160 160" width="160" height="160" fill="none" aria-hidden="true" focusable="false">
    <circle className="footer-v2-orbit-aura" cx="80" cy="80" r="26" />
    <circle className="footer-v2-orbit-wave" cx="80" cy="80" r="20" />
    {tracks.map((track, index) => <g key={index} transform={`rotate(${track.rotation} 80 80)`} data-footer-orbit-track data-phase={track.phase} data-duration={track.duration} data-direction={track.direction}>
      <ellipse className="footer-v2-orbit-path" cx="80" cy="80" rx={track.rx} ry={track.ry} />
      {[2, 1, 0].map((trail) => <g className={`footer-v2-orbit-particle footer-v2-orbit-particle-${trail}`} data-footer-orbit-particle={trail} key={trail} transform={staticPoint(track, trail)}>
        {trail === 0 && <circle className="footer-v2-orbit-particle-glow" r="6.5" />}
        <circle className="footer-v2-orbit-particle-dot" r={trail === 0 ? 2.8 : trail === 1 ? 1.7 : 1.1} />
      </g>)}
    </g>)}
    <g className="footer-v2-orbit-core">
      <g className="footer-v2-orbit-core-mark">
        <path d="M80 67v26M67 80h26M71 71l18 18M71 89l18-18" />
        <circle cx="80" cy="80" r="2.2" />
      </g>
    </g>
  </svg>
}
