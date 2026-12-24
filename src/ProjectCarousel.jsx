import { useId, useRef, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { asset } from './content/siteInfo'

export function ProjectCarousel({ items, label, captions, showcase = true, preloadAll = false }) {
  const track = useRef(null)
  const id = useId()
  const [active, setActive] = useState(0)

  function nearestSlide() {
    const strip = track.current
    if (!strip) return 0
    const box = strip.getBoundingClientRect()
    const center = (box.left + box.right) / 2
    return Array.from(strip.children).reduce((best, slide, index) => {
      const rect = slide.getBoundingClientRect()
      const distance = Math.abs((rect.left + rect.right) / 2 - center)
      return distance < best.distance ? { index, distance } : best
    }, { index: 0, distance: Infinity }).index
  }

  function move(delta) {
    const strip = track.current
    if (!strip) return
    const slide = strip.children[Math.min(items.length - 1, Math.max(0, nearestSlide() + delta))]
    if (!slide) return
    const from = strip.getBoundingClientRect()
    const to = slide.getBoundingClientRect()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('a11y-no-motion')
    strip.scrollBy({ left: (to.left + to.right - from.left - from.right) / 2, behavior: reduced ? 'instant' : 'smooth' })
  }

  if (!items.length) return null
  return (
    <div className={`ash-album${showcase ? ' ash-album-showcase' : ''}`}>
      <div id={id} className="ash-album-track" ref={track} role="region" aria-label={label} tabIndex={items.length > 1 ? 0 : undefined}
        onScroll={() => setActive(nearestSlide())} onKeyDown={(event) => {
          if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? 1 : -1)
        }}>
        {items.map((item, index) => {
          const caption = captions === 'gallery' ? (item.galleryCaption ?? item.title ?? '') : captions === 'details' ? (item.detailCaption ?? item.title ?? '') : captions === 'titles' ? (item.title ?? '') : ''
          // Eager-load the displayed and nearby pictures; the dedicated works gallery
          // can load all of its selected photos in advance, without slowing the overview.
          const near = Math.abs(index - active) <= 1
          const photo = <ProjectPhoto item={item} sizes="(max-width: 760px) 92vw, 850px"
            loading={preloadAll || near ? "eager" : "lazy"} fetchPriority={index === active ? "high" : near ? "auto" : "low"} />
          const displayed = item.rotateLeft ? <div className="ash-album-rotated">{photo}</div> : photo
          const colors = item.galleryTone || []
          return <figure className="ash-album-slide" key={item.image}>
            {showcase ? <div className="ash-album-stage" style={{ '--album-edge-a': colors[0], '--album-edge-b': colors[1] }}>
              <ProjectPhoto item={item} sizes="(max-width: 760px) 92vw, 850px" decorative />
              {displayed}
            </div> : displayed}
            {caption && <figcaption className="project-opening-caption">{caption}</figcaption>}
          </figure>
        })}
      </div>
      {items.length > 1 && <div className="ash-album-controls" aria-label="ניווט בתמונות">
        <button type="button" aria-label="לתמונה הקודמת" aria-controls={id} aria-disabled={active === 0} onClick={() => move(-1)}><ChevronLeft className="ash-album-prev" aria-hidden="true" /></button>
        <button type="button" aria-label="לתמונה הבאה" aria-controls={id} aria-disabled={active === items.length - 1} onClick={() => move(1)}><ChevronLeft aria-hidden="true" /></button>
      </div>}
    </div>
  )
}

export function ProjectPhoto({ item, sizes, decorative = false, loading = "lazy", fetchPriority }) {
  return (
    <img
      src={asset(item.image)}
      srcSet={item.mediumImage ? `${asset(item.mediumImage)} 640w, ${asset(item.image)} ${item.width}w` : undefined}
      sizes={item.mediumImage ? sizes : undefined}
      width={item.width}
      height={item.height}
      className={decorative ? "ash-album-ambience" : undefined}
      alt={decorative ? "" : item.alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
    />
  )
}
