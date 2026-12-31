import { useEffect, useId, useRef, type CSSProperties, type RefObject } from 'react'
import { technologies } from './technologyData'
import { useTechnologyDisclosure } from './useTechnologyDisclosure'

const listPosition = (index: number, count: number) => {
  const verticalPosition = (index + .5) * 2 / count - 1
  return {
    '--arc-factor': (1 - Math.sqrt(1 - verticalPosition ** 2)) / 2,
    '--reveal-order': index,
    '--hide-order': count - 1 - index,
  } as CSSProperties
}
const goldenAngle = Math.PI * (3 - Math.sqrt(5))
const points = technologies.map((_, index) => {
  const y = 1 - (index + .5) * 2 / technologies.length
  const radius = Math.sqrt(1 - y * y)
  const angle = index * goldenAngle
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius }
})

function TechnologyCloud() {
  const cloudRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const cloud = cloudRef.current
    if (!cloud) return
    const labels = Array.from(cloud.querySelectorAll<HTMLElement>('.floating-technology'))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const render = (time: number) => {
      const yaw = reducedMotion.matches ? .35 : time * .00028
      const pitch = reducedMotion.matches ? -.2 : -.2 + Math.sin(time * .00012) * .16
      const radius = cloud.clientWidth * .29

      points.forEach((point, index) => {
        const x = point.x * Math.cos(yaw) - point.z * Math.sin(yaw)
        const depth = point.x * Math.sin(yaw) + point.z * Math.cos(yaw)
        const y = point.y * Math.cos(pitch) - depth * Math.sin(pitch)
        const z = point.y * Math.sin(pitch) + depth * Math.cos(pitch)
        labels[index].style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${.72 + (z + 1) * .17})`
        const distanceBehind = Math.max(0, -z)
        labels[index].style.opacity = String(.92 - distanceBehind * .67)
        labels[index].style.filter = `blur(${distanceBehind * 2.8}px) brightness(${1 - distanceBehind * .34})`
        labels[index].style.zIndex = String(Math.round((z + 1) * 100))
      })

      if (!reducedMotion.matches) frame = window.requestAnimationFrame(render)
    }

    frame = window.requestAnimationFrame(render)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return <span className="technology-cloud" ref={cloudRef}>
    {technologies.map((technology) => <span className="floating-technology" key={technology}>{technology}</span>)}
  </span>
}

function CrystalStand() {
  return <svg className="crystal-stand" viewBox="0 0 400 205" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="stand-gold" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#56300d" />
        <stop offset=".18" stopColor="#bf8526" />
        <stop offset=".48" stopColor="#f3cb68" />
        <stop offset=".76" stopColor="#a76518" />
        <stop offset="1" stopColor="#45260b" />
      </linearGradient>
      <linearGradient id="stand-face" x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#f9db86" />
        <stop offset=".24" stopColor="#ad6b17" />
        <stop offset=".55" stopColor="#d99e35" />
        <stop offset=".82" stopColor="#64360c" />
        <stop offset="1" stopColor="#e5ae43" />
      </linearGradient>
      <linearGradient id="stand-neck" x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#ffe9a4" />
        <stop offset=".35" stopColor="#b87923" />
        <stop offset=".75" stopColor="#70400f" />
        <stop offset="1" stopColor="#e1ab42" />
      </linearGradient>
    </defs>
    <path d="M139 8 Q200 -8 261 8 L265 39 Q282 49 292 57 Q309 65 321 85 Q331 102 340 112 Q367 125 380 147 Q398 165 397 179 Q394 198 200 203 Q6 198 3 179 Q2 165 20 147 Q33 125 60 112 Q69 102 79 85 Q91 65 108 57 Q118 49 135 39 Z" fill="url(#stand-gold)" stroke="#59330e" strokeWidth="3" />
    <path d="M135 25 Q200 40 265 25 L265 48 Q278 54 291 62 Q282 82 200 88 Q118 82 109 62 Q122 54 135 48 Z" fill="url(#stand-neck)" stroke="#71400d" strokeWidth="3" />
    <path d="M107 65 Q200 101 293 65 Q315 76 326 104 Q310 128 200 132 Q90 128 74 104 Q85 76 107 65 Z" fill="url(#stand-face)" stroke="#6b390c" strokeWidth="3" />
    <path d="M68 109 Q101 139 200 142 Q299 139 332 109 Q361 125 377 151 Q363 178 200 182 Q37 178 23 151 Q39 125 68 109 Z" fill="url(#stand-face)" stroke="#70400e" strokeWidth="3" />
    <path d="M21 151 Q58 184 200 186 Q342 184 379 151 Q397 165 397 179 Q389 199 200 203 Q11 199 3 179 Q3 165 21 151 Z" fill="url(#stand-gold)" stroke="#4e2909" strokeWidth="3" />
    <path d="M11 174 Q45 195 200 197 Q355 195 389 174" fill="none" stroke="#f4c45f" strokeWidth="4" opacity=".8" />
    <path d="M29 150 Q75 173 200 176 Q325 173 371 150" fill="none" stroke="#ffd77a" strokeWidth="3" opacity=".8" />
    <path d="M80 105 Q112 124 200 126 Q288 124 320 105" fill="none" stroke="#f8cc6b" strokeWidth="3" opacity=".75" />
    <path d="M111 62 Q200 91 289 62" fill="none" stroke="#f4cc71" strokeWidth="3" opacity=".8" />
  </svg>
}

export function Technologies({ visible }: { visible: boolean }) {
  const { ballRef, expanded, showList, closing, toggle } = useTechnologyDisclosure<HTMLButtonElement>()
  const listId = useId()
  const splitIndex = Math.ceil(technologies.length / 2)
  const leftTechnologies = technologies.slice(0, splitIndex)
  const rightTechnologies = technologies.slice(splitIndex)

  return <section className={`technologies-section${visible || closing ? ' is-visible' : ''}${showList ? ' is-expanded' : ''}${closing ? ' is-closing' : ''}`} aria-label="Technologies" aria-hidden={!visible && !closing}>
    <div className="crystal-display">
      <button className="crystal-ball" ref={ballRef} type="button" aria-label={expanded ? 'Hide technology list' : 'Show technology list'} aria-expanded={expanded} aria-controls={listId} onClick={toggle}>
        <span className="crystal-glow" aria-hidden="true" />
        <TechnologyCloud />
      </button>
      <CrystalStand />
    </div>
    <div className="technology-lists" id={listId} hidden={!showList} aria-hidden={closing}>
      <ul className="technology-list technology-list-left" style={{ '--list-count': leftTechnologies.length } as CSSProperties}>
        {leftTechnologies.map((technology, index) => <li key={technology} style={listPosition(index, leftTechnologies.length)}>{technology}</li>)}
      </ul>
      <ul className="technology-list technology-list-right" style={{ '--list-count': rightTechnologies.length } as CSSProperties}>
        {rightTechnologies.map((technology, index) => <li key={technology} style={listPosition(index, rightTechnologies.length)}>{technology}</li>)}
      </ul>
    </div>
  </section>
}

export function MobileTechnologies({ showList, closing, ballRef, onToggle }: { showList: boolean; closing: boolean; ballRef: RefObject<HTMLSpanElement | null>; onToggle?: () => void }) {
  return <span className="mobile-technologies-content" ref={ballRef}>
    {showList && <span className={`technology-list mobile-technology-list${closing ? ' is-closing' : ''}`} aria-hidden={closing}>
      {technologies.map((technology) => <span key={technology}>{technology}</span>)}
    </span>}
    <span className="crystal-ball" role={onToggle ? 'button' : undefined} tabIndex={onToggle ? 0 : undefined} aria-label={onToggle ? (showList ? 'Hide technology list' : 'Show technology list') : undefined} aria-expanded={onToggle ? showList && !closing : undefined} onClick={onToggle} onKeyDown={onToggle ? (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onToggle() } } : undefined}>
      <span className="crystal-glow" aria-hidden="true" />
      <TechnologyCloud />
    </span>
    <CrystalStand />
  </span>
}
