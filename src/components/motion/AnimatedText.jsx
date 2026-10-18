import { Children, Fragment, cloneElement, isValidElement } from 'react'

const untouchedElements = new Set(['svg', 'br', 'wbr', 'img', 'picture', 'video', 'canvas'])

function readText(children) {
  return Children.toArray(children).map((child) => {
    if (typeof child === 'string' || typeof child === 'number') return String(child)
    if (!isValidElement(child) || child.type === 'svg' || child.props['aria-hidden']) return ''
    if (child.type === 'br') return ' '
    return readText(child.props.children)
  }).join('')
}

function splitText(children, mode, prefix = 'text') {
  return Children.toArray(children).map((child, childIndex) => {
    const key = `${prefix}-${childIndex}`

    if (typeof child === 'string' || typeof child === 'number') {
      return String(child).split(/(\s+)/).filter(Boolean).map((part, partIndex) => {
        // Spaces stay outside the masks so native line wrapping is preserved.
        if (/^\s+$/.test(part)) return part
        return <span className="motion-word-mask" key={`${key}-${partIndex}`}><span className="motion-word">{mode === 'characters'
          ? Array.from(part).map((character, characterIndex) => <span className="motion-char" key={characterIndex}>{character}</span>)
          : part}</span></span>
      })
    }

    if (isValidElement(child) && child.type === Fragment) return cloneElement(child, { key }, splitText(child.props.children, mode, key))
    if (!isValidElement(child) || typeof child.type !== 'string' || untouchedElements.has(child.type) || child.props['data-motion-skip']) return child
    return cloneElement(child, { key }, splitText(child.props.children, mode, key))
  })
}

export default function AnimatedText({ as: Tag = 'h2', children, className = '', mode = 'words', ...props }) {
  const textMode = mode === 'characters' ? 'characters' : 'words'
  const label = readText(children).replace(/\s+/g, ' ').trim()

  return <Tag {...props} className={`motion-text ${className}`.trim()} data-text-reveal={textMode} aria-label={props['aria-label'] || label}>
    <span className="motion-text-content" aria-hidden="true">{splitText(children, textMode)}</span>
  </Tag>
}
