const aboutDescription = [
  "I'm a Software Engineer with four years of experience, an entrepreneurial mindset, and a habit of turning curiosity into projects.",
  "I've worked on enterprise applications in healthcare and banking, built products from scratch, founded an open-source CMS, and created software to solve real-world problems. I enjoy taking ownership, figuring things out, and making complex things feel simple. I'm particularly drawn to challenges that require me to learn something new. Knowing how to do something is great, but figuring out how to do something I've never done before is even better.",
  "Outside of tech, I'm interested in astrology, learning Japanese, and animal welfare. I've spent part of my life rescuing cats, which, much like software engineering, requires patience, adaptability, and occasionally dealing with unexpected behaviour. I believe in curiosity, continuous growth, and aiming unreasonably high. After all, the sky isn't the limit when there are footprints on the Moon.",
]

const mobileAboutDescription = [
  "I'm a Software Engineer with four years of experience, a can-do attitude, and a passion for building things. I enjoy taking ownership, learning something new, and making complex things feel simple.",
  "Beyond tech, I'm passionate about astrology, Japan, and rescuing cats.",
  "The sky isn't the limit when there are footprints on the Moon.",
]

function AboutDescription() {
  return aboutDescription.map((paragraph) => <p className="about-description" key={paragraph}>{paragraph}</p>)
}

export function AboutMe({ visible }: { visible: boolean }) {
  return (
    <section className={`about-section${visible ? ' is-visible' : ''}`} aria-label="About Anna" aria-hidden={!visible}>
      <p className="about-title">Hi, I'm Anna!</p>
      <AboutDescription />
    </section>
  )
}

export function MobileAboutMe() {
  return (
    <section className="about-section-mobile">
      <p className="about-description">Hi, I'm Anna!</p>
      {mobileAboutDescription.map((paragraph) => <p className="about-description" key={paragraph}>{paragraph}</p>)}
    </section>
  )
}
