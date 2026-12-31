import { useRef, useState, type CSSProperties } from 'react'
import { MobileAboutMe } from './AboutMe'
import { MobileProjects } from './Projects'
import { MobileExperience } from './Experience'
import { MobileTechnologies } from './Technologies'
import { MobileContact } from './Contact'
import { useTechnologyDisclosure } from './useTechnologyDisclosure'
import { cards } from './cards'

const wrapIndex = (index: number) => (index + cards.length) % cards.length
const cardOffset = (index: number, active: number) =>
  ((index - active + cards.length + Math.floor(cards.length / 2)) % cards.length) - Math.floor(cards.length / 2)

export function MobilePortfolio({ introPhase, introReady }: { introPhase: number; introReady: boolean }) {
  const [menuOpen, setMenuOpen] = useState(() => window.scrollY < 10)
  const [hasEnteredSection, setHasEnteredSection] = useState(() => window.scrollY >= 10)
  const [activeCard, setActiveCard] = useState(0)
  const [previousCard, setPreviousCard] = useState(0)
  const touchStart = useRef<number | null>(null)
  const swipeJustEnded = useRef(false)
  const technologies = useTechnologyDisclosure<HTMLSpanElement>(false)
  const showCard = (index: number) => {
    setPreviousCard(activeCard)
    setActiveCard(index)
  }

  const selectCard = (index: number) => {
    if (swipeJustEnded.current) { swipeJustEnded.current = false; return }
    if (index !== activeCard) { showCard(index); return }
    setHasEnteredSection(true)
    setMenuOpen(false)
    document.getElementById(`mobile-section-${index}`)?.scrollIntoView({ behavior: 'smooth' })
  }
  const toggleMenu = () => {
    if (!menuOpen) {
      const viewportMiddle = window.innerHeight / 2
      const current = cards.findIndex((_, index) => {
        const bounds = document.getElementById(`mobile-section-${index}`)?.getBoundingClientRect()
        return bounds && bounds.top <= viewportMiddle && bounds.bottom > viewportMiddle
      })
      if (current >= 0) { setActiveCard(current); setPreviousCard(current) }
    }
    setMenuOpen((open) => !open)
  }

  return <main className={`mobile-portfolio-page${menuOpen ? ' is-menu-open' : ''}${introPhase < 6 ? ' is-introducing' : ''}${introPhase < 4 ? ' is-header-introducing' : ''}`} aria-label="Anna Kocot portfolio">
    <header className="mobile-page-header"><h1>Anna Kocot</h1><p>Software Engineer</p></header>
    {introPhase < 8 && <div className={`intro-scene ${introPhase === 0 && !introReady ? 'intro-pending' : `intro-phase-${introPhase}`}`} aria-hidden="true">
      <div className="intro-deck">
        {cards.map((card, index) => <div className="intro-card" key={card.label} style={{ '--intro-index': index } as CSSProperties}><span className="intro-card-back" /></div>)}
        <div className="intro-card intro-anna"><span className="intro-anna-flip"><span className="intro-anna-back" /><span className="intro-anna-inner" /></span></div>
      </div>
    </div>}
    {cards.map((card, index) => <section className="mobile-portfolio-section" id={`mobile-section-${index}`} key={card.label} aria-labelledby={`mobile-heading-${index}`}>
      <h2 className="mobile-section-heading" id={`mobile-heading-${index}`}><img src={card.image} alt={card.label} /></h2>
      <div className="mobile-section-content">
        {index === 0 && <MobileAboutMe />}
        {index === 1 && <MobileProjects swipeable />}
        {index === 2 && <MobileExperience swipeable />}
        {index === 3 && <MobileTechnologies showList={technologies.showList} closing={technologies.closing} ballRef={technologies.ballRef} onToggle={technologies.toggle} />}
        {index === 4 && <MobileContact />}
      </div>
    </section>)}
    <nav className="mobile-page-nav" aria-label="Portfolio sections">
      {menuOpen && introPhase >= 6 && <div className={`mobile-reopen-menu${introPhase < 8 ? ' is-opening' : ''}`} aria-label="Choose a portfolio section"
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; swipeJustEnded.current = false }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return
          const distance = event.changedTouches[0].clientX - touchStart.current
          touchStart.current = null
          if (Math.abs(distance) < 40) return
          swipeJustEnded.current = true
          showCard(wrapIndex(activeCard + (distance < 0 ? 1 : -1)))
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') { setMenuOpen(false); return }
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          const next = wrapIndex(activeCard + (event.key === 'ArrowRight' ? 1 : -1))
          showCard(next)
          event.currentTarget.querySelectorAll<HTMLButtonElement>('.mobile-reopen-card')[next]?.focus()
        }}>
        <p>Pick a card</p>
        {cards.map((card, index) => <button key={card.label} type="button" className={`mobile-reopen-card mobile-position-${cardOffset(index, activeCard) + 2}${index === activeCard ? ' is-mobile-active' : ''}${Math.abs(cardOffset(index, previousCard) - cardOffset(index, activeCard)) > 1 ? ' is-wrapping' : ''}`} aria-label={`${index === activeCard ? 'Go to' : 'Show'} ${card.label}`} tabIndex={index === activeCard && introPhase >= 8 ? 0 : -1} onClick={() => selectCard(index)}><span className="mobile-reopen-flip" aria-hidden="true"><span className="mobile-reopen-face mobile-reopen-face-front"><img src={card.image} alt="" /></span><span className="mobile-reopen-face mobile-reopen-face-back" /></span></button>)}
        {!hasEnteredSection && <div className="mobile-swipe-cue" role="img" aria-label="Swipe sideways to browse cards"><span className="mobile-swipe-track" aria-hidden="true"><span /><span /><span /><span /></span><span className="mobile-swipe-hand" aria-hidden="true">☝︎</span></div>}
      </div>}
      {introPhase >= 8 && hasEnteredSection && <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close card menu' : 'Open card menu'} aria-expanded={menuOpen} onClick={toggleMenu} />}
    </nav>
  </main>
}
