export function Contact({ visible }: { visible: boolean }) {
  return <section className={`simple-section${visible ? ' is-visible' : ''}`} aria-label="Contact" aria-hidden={!visible}>Contact details coming soon.</section>
}

export function MobileContact() {
  return <span className="mobile-empty-content">Contact details coming soon.</span>
}
