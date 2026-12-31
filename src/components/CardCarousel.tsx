import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type CarouselItem = { key: string; content: ReactNode }

export function CardCarousel({ items, label, sectionClassName, cardClassName, visible, onMove }: {
  items: CarouselItem[]
  label: string
  sectionClassName: string
  cardClassName: string
  visible: boolean
  onMove?: () => void
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const touchStartX = useRef<number | null>(null)
  const lastWheelTime = useRef(0)

  const move = useCallback((direction: number) => {
    onMove?.()
    const current = activeIndexRef.current
    const next = (current + direction + items.length) % items.length
    activeIndexRef.current = next
    setPreviousIndex(current)
    setActiveIndex(next)
  }, [items.length, onMove])

  useEffect(() => {
    if (!visible) return

    const scrollCardsFirst = (event: WheelEvent) => {
      const section = sectionRef.current
      if (!section || !section.contains(event.target as Node) || event.ctrlKey || event.metaKey) return
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const delta = horizontal ? event.deltaX : event.deltaY
      if (Math.abs(delta) < 2) return
      event.preventDefault()
      const cardContent = section.querySelector<HTMLElement>('.card-carousel-card.is-active .project-card-back:not([inert]), .card-carousel-card.is-active .project-card-inner:not(.is-flippable)')
      if (!horizontal && cardContent) {
        const remaining = cardContent.scrollHeight - cardContent.clientHeight - cardContent.scrollTop
        if ((delta > 0 && remaining > 1) || (delta < 0 && cardContent.scrollTop > 1)) {
          cardContent.scrollTop += delta
          return
        }
      }
      const now = performance.now()
      if (now - lastWheelTime.current < 420) return
      lastWheelTime.current = now
      move(delta > 0 ? 1 : -1)
    }

    window.addEventListener('wheel', scrollCardsFirst, { passive: false })
    return () => window.removeEventListener('wheel', scrollCardsFirst)
  }, [visible, move])

  return (
    <section ref={sectionRef} className={`${sectionClassName} card-carousel`} aria-label={label} aria-roledescription="carousel" aria-hidden={!visible} tabIndex={visible ? 0 : -1}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        move(event.key === 'ArrowRight' ? 1 : -1)
      }}
      onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return
        const distance = event.changedTouches[0].clientX - touchStartX.current
        touchStartX.current = null
        if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1)
      }}>
      {items.map((item, index) => {
        const position = (index - activeIndex + items.length) % items.length
        const previousPosition = (index - previousIndex + items.length) % items.length
        const last = items.length - 1
        const wrapping = (position > 1 && position < last) || (previousPosition > 1 && previousPosition < last) || (position === 1 && previousPosition === last) || (position === last && previousPosition === 1)
        return <article className={`${cardClassName} card-carousel-card${position === 0 ? ' is-active' : position === 1 ? ' is-next' : position === last ? ' is-previous' : ' is-far'}${wrapping ? ' is-wrapping' : ''}`} key={item.key}
          aria-hidden={position !== 0} inert={position !== 0}>
          {item.content}
        </article>
      })}
      <button className="card-carousel-control is-previous" type="button" aria-label={`Previous ${label.toLowerCase()} card`} onClick={() => move(-1)}>‹</button>
      <button className="card-carousel-control is-next" type="button" aria-label={`Next ${label.toLowerCase()} card`} onClick={() => move(1)}>›</button>
      <span className="card-carousel-count" aria-live="polite">{activeIndex + 1} / {items.length}</span>
    </section>
  )
}
