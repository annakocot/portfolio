import { useCallback, useEffect, useRef, useState } from 'react'
import { technologies } from './technologyData'

const listAnimationDuration = 360 + (technologies.length - 1) * 95

export function useTechnologyDisclosure<T extends HTMLElement>(closeOnScroll = true) {
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed')
  const ballRef = useRef<T>(null)
  const close = useCallback(() => setPhase((current) => current === 'open' ? 'closing' : current), [])
  const toggle = useCallback(() => setPhase((current) => current === 'open' ? 'closing' : 'open'), [])

  useEffect(() => {
    if (phase !== 'closing') return
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : listAnimationDuration
    const timer = window.setTimeout(() => setPhase('closed'), duration)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'open') return
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!ballRef.current?.contains(event.target as Node)) close()
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    if (closeOnScroll) {
      document.addEventListener('scroll', close, true)
      window.addEventListener('scroll', close, { passive: true })
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      if (closeOnScroll) {
        document.removeEventListener('scroll', close, true)
        window.removeEventListener('scroll', close)
      }
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [phase, close, closeOnScroll])

  return { ballRef, expanded: phase === 'open', showList: phase !== 'closed', closing: phase === 'closing', toggle }
}
