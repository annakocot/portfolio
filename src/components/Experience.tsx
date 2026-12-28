export function Experience({ visible }: { visible: boolean }) {
  return <section className={`simple-section${visible ? ' is-visible' : ''}`} aria-label="Experience" aria-hidden={!visible}>Experience details coming soon.</section>
}

export function MobileExperience() {
  return <span className="mobile-empty-content">Experience details coming soon.</span>
}
