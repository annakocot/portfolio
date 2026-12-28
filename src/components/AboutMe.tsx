const aboutText = 'Hi, I’m Anna. I’m a software engineer with four years of experience across various fields. I lean heavily toward front end development, where I got my start.'

export function AboutMe({ visible }: { visible: boolean }) {
  return (
    <section className={`about-section${visible ? ' is-visible' : ''}`} aria-label="About Anna" aria-hidden={!visible}>
      <p className="about-description">{aboutText}</p>
    </section>
  )
}

export function MobileAboutMe() {
  return (
    <span className="mobile-about-content">{aboutText}</span>
  )
}
