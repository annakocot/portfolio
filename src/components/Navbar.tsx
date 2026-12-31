import { useRef, useState, type CSSProperties } from 'react'
import { MobileAboutMe } from './AboutMe'
import { MobileProjects } from './Projects'
import { MobileExperience } from './Experience'
import { MobileTechnologies } from './Technologies'
import { useTechnologyDisclosure } from './useTechnologyDisclosure'
import { MobileContact } from './Contact'
import { cards } from './cards'

const wrapCardIndex = (index: number) => (index + cards.length) % cards.length
const mobileOffset = (index: number, activeIndex: number) =>
  ((index - activeIndex + cards.length + Math.floor(cards.length / 2)) % cards.length) - Math.floor(cards.length / 2)

type NavbarProps = { selectedCard: number | null; scrollProgress: number; technologyLift: number; isMobile: boolean; isScrolled: boolean; mobileCard: number; onMobileCardChange: (index: number) => void; onCardSelect: (index: number) => void }

const mix = (start: number, end: number, progress: number) => start + (end - start) * progress
const getOpenProgress = (progress: number, isLastCard = false, isTechnologyCard = false) =>
  Math.max(0, Math.min(1, progress / .3, isLastCard ? 1 : isTechnologyCard ? (1 - progress) / .1 : (.9 - progress) / .2))

export function Navbar({ selectedCard, scrollProgress, technologyLift, isMobile, isScrolled, mobileCard, onMobileCardChange, onCardSelect }: NavbarProps) {
  const technologiesList = useTechnologyDisclosure<HTMLSpanElement>(false)
  const swipeStartX = useRef<number | null>(null)
  const ignoreSwipeClick = useRef(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pickCard = (index: number) => {
    if (ignoreSwipeClick.current) { ignoreSwipeClick.current = false; return }
    if (isMobile && isScrolled && mobileMenuOpen && index !== mobileCard) { onMobileCardChange(index); return }
    if (isMobile && !isScrolled && index !== mobileCard) { onMobileCardChange(index); return }
    setMobileMenuOpen(false)
    onCardSelect(index)
  }
  const endSwipe = (endX: number) => {
    if (swipeStartX.current === null || !isMobile || (isScrolled && !mobileMenuOpen)) return
    const distance = endX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(distance) < 40) return
    ignoreSwipeClick.current = true
    onMobileCardChange(wrapCardIndex(mobileCard + (distance < 0 ? 1 : -1)))
  }
  const getSelectedStyle = (index: number): CSSProperties => {
    if (!isScrolled || selectedCard !== index) return {}
    const vw = window.innerWidth
    const vh = window.innerHeight
    const openProgress = getOpenProgress(scrollProgress, index === cards.length - 1, index === 3)
    const stackIndex = index
    if (isMobile) {
      const startWidth = Math.min(133, (vw / 2 - 12) * .7, vh * .21)
      const endWidth = vw
      const startX = (stackIndex - 2) * 56
      const startY = Math.min(285, vw * .75 - 18, vh * .45) - 72
      const startRotation = -12 + stackIndex * 8
      return {
        '--card-open-progress': openProgress,
        width: mix(startWidth, endWidth, openProgress),
        height: mix(startWidth * 1.5, vh, openProgress),
        transform: `translateX(calc(-50% + ${mix(startX, 0, openProgress)}px)) translateY(${mix(startY, 0, openProgress)}px) rotate(${mix(startRotation, 0, openProgress)}deg)`,
        transition: 'none',
      } as CSSProperties
    }
    const startWidth = Math.min(226, vh * .3)
    const middleWidth = Math.min(452, vh * .6)
    const endWidth = index === 0 ? Math.min(vw * .3, vh * .34) : index === 1 || index === 2 ? Math.min(170, vh * .23) : middleWidth / 2
    const startX = vw / 2 + stackIndex * Math.min(90, Math.max(45, vw * .06))
    const startY = vh - 200 + (index === 1 || index === 2 ? 388 : 328) - stackIndex * 8 - startWidth * .75
    const aboutTextWidth = vw <= 1050
      ? Math.min(500, vw * .85 - endWidth - 100)
      : Math.min(500, vw * .5 - endWidth / 2 - 50)
    const endX = index === 0
      ? vw * (vw <= 1050 ? .15 : .25) + aboutTextWidth + 50 + endWidth / 2
      : vw / 2
    const endY = vh * (index === 0 ? .3 : .08) + endWidth * .75 - 80
    const firstHalf = Math.min(1, openProgress * 2)
    const secondHalf = Math.max(0, openProgress * 2 - 1)
    const width = openProgress <= .5 ? mix(startWidth, middleWidth, firstHalf) : mix(middleWidth, endWidth, secondHalf)
    const centerX = openProgress <= .5 ? mix(startX, vw / 2, firstHalf) : mix(vw / 2, endX, secondHalf)
    const centerY = openProgress <= .5 ? mix(startY, vh / 2, firstHalf) : mix(vh / 2, endY, secondHalf)
    return {
      width,
      transform: `translateX(calc(-50% + ${centerX - vw / 2}px)) translateY(${centerY - (vh - 200 - width * .75) - (index === 3 ? technologyLift : 0)}px) rotate(${mix(-12 + stackIndex * 8, 0, firstHalf)}deg)`,
      opacity: index === 3 ? Math.max(0, Math.min(1, (.9 - scrollProgress) / .06)) : undefined,
      transition: 'none',
    }
  }
  const getMobileImageStyle = (index: number): CSSProperties | undefined => {
    if (!isScrolled || !isMobile || selectedCard !== index) return undefined
    const vh = window.innerHeight
    const startWidth = Math.min(133, (window.innerWidth / 2 - 12) * .7, vh * .21)
    const middleWidth = Math.min(window.innerWidth - 48, vh * .5)
    const openProgress = getOpenProgress(scrollProgress, index === cards.length - 1, index === 3)
    const firstHalf = Math.min(1, openProgress * 2)
    const secondHalf = Math.max(0, openProgress * 2 - 1)
    const width = openProgress <= .5 ? mix(startWidth, middleWidth, firstHalf) : mix(middleWidth, 120, secondHalf)
    return {
      width,
      marginTop: Math.max(0, vh / 2 - 104 - width * .75) * (1 - secondHalf) * openProgress,
      transition: 'none',
    }
  }
  return (
      <section className={`tarot-nav${mobileMenuOpen ? ' mobile-menu-open' : ''}`} aria-label="Portfolio cards"
        onTouchStart={(event) => { ignoreSwipeClick.current = false; swipeStartX.current = event.touches[0].clientX }}
        onTouchEnd={(event) => endSwipe(event.changedTouches[0].clientX)}
        onKeyDown={(event) => {
          if (!isMobile || (isScrolled && !mobileMenuOpen) || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
          event.preventDefault()
          const next = wrapCardIndex(mobileCard + (event.key === 'ArrowRight' ? 1 : -1))
          onMobileCardChange(next)
          event.currentTarget.querySelectorAll<HTMLButtonElement>(mobileMenuOpen ? '.mobile-reopen-card' : '.tarot-card')[next]?.focus()
        }}>
        {isMobile && !isScrolled && <div className="mobile-swipe-cue" role="img" aria-label="Swipe sideways to browse cards"><span className="mobile-swipe-track" aria-hidden="true"><span /><span /><span /><span /></span><span className="mobile-swipe-hand" aria-hidden="true">☝︎</span></div>}
        {isMobile && isScrolled && <button className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? 'Close card menu' : 'Open card menu'} aria-expanded={mobileMenuOpen} onClick={() => { if (!mobileMenuOpen && selectedCard !== null) onMobileCardChange(selectedCard); setMobileMenuOpen((open) => !open) }} />}
        {isMobile && isScrolled && mobileMenuOpen && <div className="mobile-reopen-menu" aria-label="Choose a portfolio card">
          <p>Pick a card</p>
          {cards.map((card, index) => <button key={card.label} type="button" className={`mobile-reopen-card mobile-position-${mobileOffset(index, mobileCard) + 2}${index === mobileCard ? ' is-mobile-active' : ''}`} aria-label={`${index === mobileCard ? 'Go to' : 'Show'} ${card.label}`} tabIndex={index === mobileCard ? 0 : -1} onClick={() => pickCard(index)}>{index === mobileCard ? <img src={card.image} alt="" /> : <span className="mobile-reopen-back" aria-hidden="true" />}</button>)}
        </div>}
        <div className={`tarot-hand${selectedCard === null ? '' : ' has-selection'}`}>
          {cards.map((card, index) => (
            <button type="button" className={`tarot-card has-front-image${selectedCard === index ? ' is-selected' : ''}${mobileCard === index ? ' is-mobile-active' : ''} mobile-position-${mobileOffset(index, mobileCard) + 2}`}
              key={card.label} aria-label={isMobile && isScrolled && selectedCard === index ? card.label : `${isMobile && !isScrolled && index !== mobileCard ? 'Show' : 'Go to'} ${card.label}`}
              aria-describedby={isMobile && isScrolled && selectedCard === index ? `mobile-card-content-${index}` : undefined}
              aria-pressed={selectedCard === index}
              aria-expanded={isMobile && isScrolled && selectedCard === 3 && index === 3 ? technologiesList.expanded : undefined}
              tabIndex={!isMobile ? 0 : isScrolled ? -1 : index === mobileCard ? 0 : -1}
              onClick={(event) => {
                if (isMobile && isScrolled && selectedCard === 3 && index === 3 && (event.detail === 0 || (event.target instanceof Element && event.target.closest('.crystal-ball')))) {
                  technologiesList.toggle()
                  return
                }
                pickCard(index)
              }}
              style={{ '--card-index': index, '--stack-index': index, ...getSelectedStyle(index) } as CSSProperties}>
              <span className="card-flip" aria-hidden="true" style={isScrolled && selectedCard === index ? { transform: `rotateY(${180 * (1 - Math.min(1, getOpenProgress(scrollProgress, index === cards.length - 1, index === 3) * 2))}deg)`, transition: 'none' } : undefined}>
                <span className="card-face card-front">
                  <img className="card-front-image" src={card.image} alt="" style={getMobileImageStyle(index)} />
                  <span className="mobile-card-content" id={`mobile-card-content-${index}`} style={isScrolled && isMobile && selectedCard === index ? { opacity: Math.max(0, Math.min(1, (scrollProgress - .28) / .12, index === cards.length - 1 ? 1 : (.78 - scrollProgress) / .12)) } : undefined}>
                    {index === 0 && <MobileAboutMe />}
                    {index === 1 && <MobileProjects />}
                    {index === 2 && <MobileExperience />}
                    {index === 3 && <MobileTechnologies showList={technologiesList.showList} closing={technologiesList.closing} ballRef={technologiesList.ballRef} />}
                    {index === 4 && <MobileContact />}
                  </span>
                </span>
                <span className="card-face card-back">
                  <span className="card-inner card-back-inner" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
  )
}
