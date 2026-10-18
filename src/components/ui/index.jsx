export function Arrow({ diagonal = true, size = 20, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}</svg>
}
export function Button({ href, children, variant = 'dark', className = '', ...props }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} className={`button button-${variant} ${className}`} {...props}><span>{children}</span><Arrow size={17} /></Tag>
}
export function SectionLabel({ children, number, className = '' }) {
  return <p className={`eyebrow ${className}`}><span className="label-square" />{children}{number && <span className="label-number">/{number}</span>}</p>
}
export function Logo({ light = false, compact = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="/" aria-label="Nexwebglobal home"><svg className="brand-mark" viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true"><path d="M5 29V7h7l12 17V7h7v22h-7L12 12v17H5Z" fill="currentColor" /><path d="m25 7 6-5v5h-6Z" fill="#FF5722" /></svg>{!compact && <span>nexwebglobal<span className="brand-dot" aria-hidden="true">✳</span></span>}</a>
}
