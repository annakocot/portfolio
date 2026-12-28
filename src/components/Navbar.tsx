import { useRef, type CSSProperties } from 'react'
import { MobileAboutMe } from './AboutMe'
import { MobileProjects } from './Projects'
import { MobileExperience } from './Experience'
import { MobileTechnologies } from './Technologies'
import { MobileContact } from './Contact'
import { cards } from './cards'

const wrapCardIndex = (index: number) => (index + cards.length) % cards.length
const mobileOffset = (index: number, activeIndex: number) =>
  ((index - activeIndex + cards.length + Math.floor(cards.length / 2)) % cards.length) - Math.floor(cards.length / 2)

type NavbarProps = { selectedCard: number | null; scrollProgress: number; isMobile: boolean; isScrolled: boolean; mobileCard: number; onMobileCardChange: (index: number) => void; onCardSelect: (index: number) => void }

const mix = (start: number, end: number, progress: number) => start + (end - start) * progress

export function Navbar({ selectedCard, scrollProgress, isMobile, isScrolled, mobileCard, onMobileCardChange, onCardSelect }: NavbarProps) {
  const swipeStartX = useRef<number | null>(null)
  const ignoreSwipeClick = useRef(false)
  const pickCard = (index: number) => {
    if (ignoreSwipeClick.current) { ignoreSwipeClick.current = false; return }
    if (isMobile && !isScrolled && index !== mobileCard) { onMobileCardChange(index); return }
    onCardSelect(index)
  }
  const endSwipe = (endX: number) => {
    if (swipeStartX.current === null || !isMobile || isScrolled) return
    const distance = endX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(distance) < 40) return
    ignoreSwipeClick.current = true
    onMobileCardChange(wrapCardIndex(mobileCard + (distance < 0 ? 1 : -1)))
  }
  const getSelectedStyle = (index: number): CSSProperties => {
    if (!isScrolled || isMobile || selectedCard !== index) return {}
    const vw = window.innerWidth
    const vh = window.innerHeight
    const startWidth = 226
    const middleWidth = Math.min(452, vh * .6)
    const endWidth = index === 0 ? Math.min(vw * .3, vh * .34) : middleWidth / 2
    const startX = vw / 2 + (index - 2) * 112
    const startY = vh - 200 + [36, 18, 0, 18, 36][index] - startWidth * .75
    const endX = index === 0 ? vw * (vw <= 1050 ? .79 : .75) : vw / 2
    const endY = vh * (index === 0 ? .3 : .08) + endWidth * .75
    const firstHalf = Math.min(1, scrollProgress * 2)
    const secondHalf = Math.max(0, scrollProgress * 2 - 1)
    const width = scrollProgress <= .5 ? mix(startWidth, middleWidth, firstHalf) : mix(middleWidth, endWidth, secondHalf)
    const centerX = scrollProgress <= .5 ? mix(startX, vw / 2, firstHalf) : mix(vw / 2, endX, secondHalf)
    const centerY = scrollProgress <= .5 ? mix(startY, vh / 2, firstHalf) : mix(vh / 2, endY, secondHalf)
    return {
      width,
      transform: `translateX(calc(-50% + ${centerX - vw / 2}px)) translateY(${centerY - (vh - 200 - width * .75)}px) rotate(${mix((index - 2) * 13, 0, firstHalf)}deg)`,
      transition: 'none',
    }
  }
  const getMobileImageStyle = (index: number): CSSProperties | undefined => {
    if (!isScrolled || !isMobile || selectedCard !== index) return undefined
    const vh = window.innerHeight
    const middleWidth = Math.min(window.innerWidth - 48, vh * .5)
    const firstHalf = Math.min(1, scrollProgress * 2)
    const secondHalf = Math.max(0, scrollProgress * 2 - 1)
    const width = scrollProgress <= .5 ? mix(190, middleWidth, firstHalf) : mix(middleWidth, 120, secondHalf)
    return {
      width,
      marginTop: Math.max(0, vh / 2 - 104 - width * .75) * (1 - secondHalf),
      transition: 'none',
    }
  }
  return (
      <section className="tarot-nav" aria-label="Portfolio cards"
        onTouchStart={(event) => { ignoreSwipeClick.current = false; swipeStartX.current = event.touches[0].clientX }}
        onTouchEnd={(event) => endSwipe(event.changedTouches[0].clientX)}
        onKeyDown={(event) => {
          if (!isMobile || isScrolled || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
          event.preventDefault()
          const next = wrapCardIndex(mobileCard + (event.key === 'ArrowRight' ? 1 : -1))
          onMobileCardChange(next)
          event.currentTarget.querySelectorAll('button')[next]?.focus()
        }}>
        <div className={`tarot-hand${selectedCard === null ? '' : ' has-selection'}`}>
          {cards.map((card, index) => (
            <button type="button" className={`tarot-card has-front-image${selectedCard === index ? ' is-selected' : ''}${mobileCard === index ? ' is-mobile-active' : ''} mobile-position-${mobileOffset(index, mobileCard) + 2}`}
              key={card.label} aria-label={isMobile && isScrolled && selectedCard === index ? card.label : `${isMobile && !isScrolled && index !== mobileCard ? 'Show' : 'Go to'} ${card.label}`}
              aria-describedby={isMobile && isScrolled && selectedCard === index ? `mobile-card-content-${index}` : undefined}
              aria-pressed={selectedCard === index}
              tabIndex={!isMobile || isScrolled || index === mobileCard ? 0 : -1}
              onClick={() => pickCard(index)}
              style={{ '--card-index': index, '--stack-index': index - (selectedCard !== null && index > selectedCard ? 1 : 0), ...getSelectedStyle(index) } as CSSProperties}>
              <span className="card-flip" aria-hidden="true" style={isScrolled && !isMobile && selectedCard === index ? { transform: `rotateY(${180 * (1 - Math.min(1, scrollProgress * 2))}deg)`, transition: 'none' } : undefined}>
                <span className="card-face card-front">
                  <img className="card-front-image" src={card.image} alt="" style={getMobileImageStyle(index)} />
                  <span className="mobile-card-content" id={`mobile-card-content-${index}`} style={isScrolled && isMobile && selectedCard === index ? { opacity: Math.max(0, Math.min(1, (scrollProgress - .7) / .3)) } : undefined}>
                    {index === 0 && <MobileAboutMe />}
                    {index === 1 && <MobileProjects />}
                    {index === 2 && <MobileExperience />}
                    {index === 3 && <MobileTechnologies />}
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
