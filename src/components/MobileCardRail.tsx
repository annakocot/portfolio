import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type RailItem = { key: string; content: ReactNode }

export function MobileCardRail({ label, trackClassName, items, infinite = false }: { label: string; trackClassName: string; items: RailItem[]; infinite?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number; index: number } | null>(null)
  const ignoreClick = useRef(false)
  const wrapping = useRef(false)
  const wrapTimer = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToSlot = (slot: number, behavior: ScrollBehavior) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[slot] as HTMLElement
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior })
  }

  const finishWrap = (cloneSlot: number) => {
    window.clearTimeout(wrapTimer.current)
    scrollToSlot(cloneSlot === 0 ? items.length : 1, 'instant')
    wrapping.current = false
  }

  const moveFrom = (index: number, direction: number) => {
    if (wrapping.current) return
    const next = (index + direction + items.length) % items.length
    const wraps = (index === 0 && direction < 0) || (index === items.length - 1 && direction > 0)
    if (infinite && wraps) {
      const cloneSlot = direction < 0 ? 0 : items.length + 1
      wrapping.current = true
      scrollToSlot(cloneSlot, 'smooth')
      wrapTimer.current = window.setTimeout(() => { if (wrapping.current) finishWrap(cloneSlot) }, 800)
    } else {
      scrollToSlot(infinite ? next + 1 : next, wraps ? 'instant' : 'smooth')
    }
    setActiveIndex(next)
  }

  useLayoutEffect(() => {
    if (infinite) scrollToSlot(1, 'instant')
    return () => window.clearTimeout(wrapTimer.current)
  }, [infinite, items.length])

  const move = (direction: number) => moveFrom(activeIndex, direction)

  return <div className="mobile-card-rail" role="region" aria-label={`${label} cards`} aria-roledescription="carousel">
    <div ref={trackRef} className={`mobile-card-rail-track ${trackClassName}`} tabIndex={0}
      onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY, index: activeIndex } }}
      onTouchEnd={(event) => {
        const start = touchStart.current
        touchStart.current = null
        if (!start) return
        const deltaX = event.changedTouches[0].clientX - start.x
        const deltaY = event.changedTouches[0].clientY - start.y
        if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) return
        ignoreClick.current = true
        window.setTimeout(() => { ignoreClick.current = false }, 180)
        const direction = deltaX < 0 ? 1 : -1
        moveFrom(start.index, direction)
      }}
      onTouchCancel={() => { touchStart.current = null }}
      onClickCapture={(event) => {
        if (!ignoreClick.current) return
        event.preventDefault()
        event.stopPropagation()
        ignoreClick.current = false
      }}
      onScroll={(event) => {
      const track = event.currentTarget
      const middle = track.getBoundingClientRect().left + track.clientWidth / 2
      let nearest = 0
      let distance = Infinity
      Array.from(track.children).forEach((card, index) => {
        const bounds = card.getBoundingClientRect()
        const candidate = Math.abs(bounds.left + bounds.width / 2 - middle)
        if (candidate < distance) { distance = candidate; nearest = index }
      })
      if (infinite) {
        const lastSlot = items.length + 1
        const atStart = nearest === 0 && track.scrollLeft <= 2
        const atEnd = nearest === lastSlot && track.scrollLeft >= track.scrollWidth - track.clientWidth - 2
        if (wrapping.current && (atStart || atEnd)) finishWrap(nearest)
        setActiveIndex(nearest === 0 ? items.length - 1 : nearest === lastSlot ? 0 : nearest - 1)
      } else {
        setActiveIndex(nearest)
      }
    }} onKeyDown={(event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }}>
      {infinite && <div className="mobile-card-rail-item" aria-hidden="true" inert>{items[items.length - 1].content}</div>}
      {items.map((item) => <div className="mobile-card-rail-item" key={item.key}>{item.content}</div>)}
      {infinite && <div className="mobile-card-rail-item" aria-hidden="true" inert>{items[0].content}</div>}
    </div>
    <div className="mobile-card-rail-controls">
      <button type="button" aria-label={`Previous ${label.toLowerCase()} card`} onClick={() => move(-1)}>‹</button>
      <span aria-live="polite">{activeIndex + 1} / {items.length}</span>
      <button type="button" aria-label={`Next ${label.toLowerCase()} card`} onClick={() => move(1)}>›</button>
    </div>
  </div>
}
