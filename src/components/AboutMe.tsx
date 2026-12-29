export function AboutMe({ visible }: { visible: boolean }) {
  return (
    <section className={`about-section${visible ? ' is-visible' : ''}`} aria-label="About Anna" aria-hidden={!visible}>
      <p className="about-description">Hi, I'm Anna!</p>
      <p className="about-description">I'm a Software Engineer with four years of experience, an entrepreneurial mindset, and a habit of turning curiosity into projects.</p>
      <p className="about-description">I'm a Software Engineer with four years of experience, an entrepreneurial mindset, and a habit of turning curiosity into actual products. I've worked on enterprise applications in healthcare and banking, built products from scratch, founded an open-source CMS, and created software to solve real-world problems.</p>
      <p className="about-description">I enjoy taking ownership, figuring things out, and making complex things feel simple. I'm particularly drawn to challenges that require me to learn something new. Knowing how to do something is great, but figuring out how to do something I've never done before is even better. Outside of tech, I'm interested in astrology, learning Japanese, and animal welfare. I've spent part of my life rescuing cats, which, much like software engineering, requires patience, adaptability, and occasionally dealing with unexpected behaviour. I believe in curiosity, continuous growth, and aiming unreasonably high. After all, the sky isn't the limit when there are footprints on the Moon.</p>
    </section>
  )
}

export function MobileAboutMe() {
  return (
    <section>
      <p className="about-description">Hi, I'm Anna!</p>
      <p className="about-description">I'm a Software Engineer with four years of experience, an entrepreneurial mindset, and a habit of turning curiosity into projects.</p>
      <p className="about-description">I've worked on enterprise applications in healthcare and banking, built products from scratch, founded an open-source CMS, and created software to solve real-world problems.I enjoy taking ownership, figuring things out, and making complex things feel simple. I'm particularly drawn to challenges that require me to learn something new. Knowing how to do something is great, but figuring out how to do something I've never done before is even better.</p>
      <p className="about-description"> Outside of tech, I'm interested in astrology, learning Japanese, and animal welfare. I've spent part of my life rescuing cats, which, much like software engineering, requires patience, adaptability, and occasionally dealing with unexpected behaviour. I believe in curiosity, continuous growth, and aiming unreasonably high. After all, the sky isn't the limit when there are footprints on the Moon.</p>
    </section>
  )
}
