import { useEffect, useState, type CSSProperties } from 'react'
import { Home } from './components/Home'
import { AboutMe } from './components/AboutMe'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Technologies } from './components/Technologies'
import { Contact } from './components/Contact'
import { Navbar } from './components/Navbar'
import { cards } from './components/cards'
import './App.css'

const getScrollStage = () => Math.min(cards.length,
  Math.max(0, Math.ceil(window.scrollY / window.innerHeight)))
const getScrollProgress = () => {
  const stage = getScrollStage()
  return stage === 0 ? 0 : (window.scrollY / window.innerHeight) - stage + 1
}

function App() {
  const [introPhase, setIntroPhase] = useState(() =>
    getScrollStage() > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 8 : 0)
  const [scrollStage, setScrollStage] = useState(getScrollStage)
  const [scrollProgress, setScrollProgress] = useState(getScrollProgress)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 600px)').matches)
  const [mobileCard, setMobileCard] = useState(0)
  const [selectedCard, setSelectedCard] = useState<number | null>(() => {
    const stage = getScrollStage()
    return stage === 0 ? null : stage - 1
  })
  const isScrolled = scrollStage > 0
  useEffect(() => {
    const timings = [5800, 7900, 10300, 12700, 14800, 16800, 18300, 19500]
    const timers = timings.map((delay, index) => window.setTimeout(() => setIntroPhase((phase) => Math.max(phase, index + 1)), delay))
    return () => timers.forEach(window.clearTimeout)
  }, [])
  const scrollToCard = (index: number) => {
    window.scrollTo({
      top: (index + 1) * window.innerHeight,
      behavior: isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)')
    const update = () => setIsMobile(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    let frame = 0
    const updateScrollStage = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const next = getScrollStage()
        setScrollStage(next)
        setScrollProgress(getScrollProgress())
        if (next > 0) setIntroPhase(8)
        setSelectedCard(next === 0 ? null : next - 1)
      })
    }
    window.addEventListener('scroll', updateScrollStage, { passive: true })
    window.addEventListener('resize', updateScrollStage)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScrollStage)
      window.removeEventListener('resize', updateScrollStage)
    }
  }, [])

  useEffect(() => {
    if (selectedCard === null) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCard(isScrolled ? scrollStage - 1 : null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedCard, isScrolled, scrollStage])

  return (
    <main className={`portfolio-page${isScrolled ? ' is-scrolled' : ''}${introPhase < 5 ? ' is-introducing' : ''}${introPhase < 7 ? ' is-header-introducing' : ''}${introPhase < 8 ? ' is-role-pending' : ''}`} aria-label="Anna Kocot portfolio" style={{ '--content-opacity': Math.max(0, Math.min(1, (scrollProgress - .65) / .35)) } as CSSProperties}>
      <Home heading={selectedCard === null ? 'Pick a card' : ''} typing={introPhase >= 5 && !isScrolled && selectedCard === null} roleTyping={introPhase >= 8 && !isScrolled} />
      <div className={`intro-scene intro-phase-${introPhase}`} aria-hidden="true">
        <div className="intro-deck">
          {cards.map((card, index) => <div className="intro-card" key={card.label} style={{ '--intro-index': index } as CSSProperties}><span className="intro-card-back" /></div>)}
          <div className="intro-card intro-anna"><span className="intro-anna-flip"><span className="intro-anna-back" /><span className="intro-anna-inner" /></span></div>
        </div>
      </div>
      <AboutMe visible={selectedCard === 0 && scrollProgress > .65} />
      <Projects visible={selectedCard === 1 && scrollProgress > .65} />
      <Experience visible={selectedCard === 2 && scrollProgress > .65} />
      <Technologies visible={selectedCard === 3 && scrollProgress > .65} />
      <Contact visible={selectedCard === 4 && scrollProgress > .65} />
      <Navbar selectedCard={selectedCard} scrollProgress={scrollProgress} isMobile={isMobile} isScrolled={isScrolled} mobileCard={mobileCard} onMobileCardChange={setMobileCard} onCardSelect={scrollToCard} />
    </main>
  )
}

export default App
