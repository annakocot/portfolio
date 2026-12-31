import { useEffect, useState, type CSSProperties } from 'react'
import { Home } from './components/Home'
import { AboutMe } from './components/AboutMe'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Technologies } from './components/Technologies'
import { Contact } from './components/Contact'
import { Navbar } from './components/Navbar'
import { MobilePortfolio } from './components/MobilePortfolio'
import { cards } from './components/cards'
import cardBackImage from './assets/rewers.png'
import annaFrontImage from './assets/star.png'
import './App.css'

const scrollStageHeight = () => window.innerHeight * 1.6
const openingScrollHeight = () => window.innerHeight * .75
const sectionScroll = () => Math.max(0, window.scrollY - openingScrollHeight())
const getScrollStage = () => Math.min(cards.length,
  Math.max(0, Math.ceil(sectionScroll() / scrollStageHeight())))
const getScrollProgress = () => {
  const stage = getScrollStage()
  return stage === 0 ? 0 : (sectionScroll() / scrollStageHeight()) - stage + 1
}

function App() {
  const [introPhase, setIntroPhase] = useState(() =>
    window.scrollY > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 8 : 0)
  const [introReady, setIntroReady] = useState(false)
  const [scrollStage, setScrollStage] = useState(getScrollStage)
  const [scrollProgress, setScrollProgress] = useState(getScrollProgress)
  const [openingProgress, setOpeningProgress] = useState(() => Math.min(1, window.scrollY / openingScrollHeight()))
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 600px)').matches)
  const [mobileCard, setMobileCard] = useState(0)
  const [selectedCard, setSelectedCard] = useState<number | null>(() => {
    const stage = getScrollStage()
    return stage === 0 ? null : stage - 1
  })
  const isScrolled = scrollStage > 0
  const isContactStage = selectedCard === cards.length - 1
  const isTechnologyStage = selectedCard === 3
  const technologyLift = isTechnologyStage
    ? 190 * Math.max(0, Math.min(1, (scrollProgress - .48) / .22, (1 - scrollProgress) / .1))
    : 0
  useEffect(() => {
    if (introPhase !== 0 || introReady) return
    let cancelled = false
    let pauseTimer = 0
    const images = [cardBackImage, annaFrontImage, ...cards.map((card) => card.image)]
    Promise.all(images.map((src) => {
      const image = new Image()
      image.src = src
      return image.decode().catch(() => undefined)
    })).then(() => {
      if (!cancelled) pauseTimer = window.setTimeout(() => setIntroReady(true), 2000)
    })
    return () => {
      cancelled = true
      window.clearTimeout(pauseTimer)
    }
  }, [introPhase, introReady])

  useEffect(() => {
    if (!introReady) return
    const timings = [5800, 7900, 10300, 12700, 14800, 16800, 18300, 19500]
    const timers = timings.map((delay, index) => window.setTimeout(() => setIntroPhase((phase) => Math.max(phase, index + 1)), delay))
    return () => timers.forEach(window.clearTimeout)
  }, [introReady])
  const scrollToCard = (index: number) => {
    window.scrollTo({
      top: openingScrollHeight() + (index + .5) * scrollStageHeight(),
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
        setOpeningProgress(Math.min(1, window.scrollY / openingScrollHeight()))
        if (next > 0 || (window.matchMedia('(max-width: 600px)').matches && window.scrollY > 0)) setIntroPhase(8)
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

  if (isMobile) return <MobilePortfolio introPhase={introPhase} introReady={introReady} />

  return (
    <main className={`portfolio-page${isScrolled ? ' is-scrolled' : ''}${selectedCard === 1 || selectedCard === 2 ? ' is-carousel-stage' : ''}${introPhase < 6 ? ' is-introducing' : ''}${introPhase < 4 ? ' is-header-introducing' : ''}`} aria-label="Anna Kocot portfolio" style={{ '--content-opacity': Math.max(0, Math.min(1, (scrollProgress - .28) / .12, isContactStage ? 1 : isTechnologyStage ? (1 - scrollProgress) / .1 : (.78 - scrollProgress) / .12)), '--opening-progress': openingProgress, '--technology-lift': `${technologyLift}px` } as CSSProperties}>
      <Home heading={selectedCard === null ? 'Pick a card' : ''} typing={introPhase >= 6 && !isScrolled && selectedCard === null} roleTyping={introPhase >= 4 && !isScrolled} />
      <div className={`intro-scene ${introPhase === 0 && !introReady ? 'intro-pending' : `intro-phase-${introPhase}`}`} aria-hidden="true">
        <div className="intro-deck">
          {cards.map((card, index) => <div className="intro-card" key={card.label} style={{ '--intro-index': index } as CSSProperties}><span className="intro-card-back" /></div>)}
          <div className="intro-card intro-anna"><span className="intro-anna-flip"><span className="intro-anna-back" /><span className="intro-anna-inner" /></span></div>
        </div>
      </div>
      <AboutMe visible={selectedCard === 0 && scrollProgress > .28 && scrollProgress < .78} />
      <Projects visible={selectedCard === 1 && scrollProgress > .28 && scrollProgress < .78} cueReady={introPhase >= 8 && selectedCard === 1 && scrollProgress >= .42 && scrollProgress < .78} />
      <Experience visible={selectedCard === 2 && scrollProgress > .28 && scrollProgress < .78} />
      <Technologies visible={isTechnologyStage && scrollProgress > .28 && scrollProgress < 1} />
      <Contact visible={isContactStage && scrollProgress > .28} />
      <Navbar selectedCard={selectedCard} scrollProgress={scrollProgress} technologyLift={technologyLift} isMobile={isMobile} isScrolled={isScrolled} mobileCard={mobileCard} onMobileCardChange={setMobileCard} onCardSelect={scrollToCard} />
    </main>
  )
}

export default App
