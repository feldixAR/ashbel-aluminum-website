import { useEffect, useRef } from 'react'

export default function CatalogDisclosure({ id, alias, title, kicker, description, visual, sketches, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const reveal = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      if (hash !== id && (!alias || hash !== alias)) return
      const card = ref.current
      if (!card) return
      card.open = true
      requestAnimationFrame(() => card.scrollIntoView({ block: 'start' }))
    }
    const onClick = (event) => {
      const href = event.target.closest('a')?.getAttribute('href')
      if (href === '#' + id || (alias && href === '#' + alias)) {
        if (ref.current) ref.current.open = true
      }
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', reveal)
      document.removeEventListener('click', onClick)
    }
  }, [id, alias])

  return <details ref={ref} id={id} className="af-disclosure">
    <summary className="af-disclosure-summary">
      <span className="af-disclosure-text">
        {kicker && <span className="af-disclosure-kicker">{kicker}</span>}
        <strong className="af-disclosure-title">{title}</strong>
        <span className="af-disclosure-description">{description}</span>
        {sketches}
        <span className="af-disclosure-toggle"><span className="af-show-more">לפרטים ולשרטוט</span><span className="af-show-less">סגירה</span><span className="af-disclosure-icon" aria-hidden="true" /></span>
      </span>
      <span className="af-disclosure-visual">{visual}</span>
    </summary>
    {children}
  </details>
}
