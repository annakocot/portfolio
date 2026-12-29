import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa"

export function Contact({ visible }: { visible: boolean }) {
  return <section className={`simple-section${visible ? ' is-visible' : ''}`} aria-label="Contact" aria-hidden={!visible}>
    <h1>Want to see what's in the cards for us?</h1>
    <p>Hit me up and I will lay out a spread. </p>
    <div className="contact-icons">
      <FaEnvelope />
      <FaGithub />
      <FaLinkedin />
    </div>

  </section>
}

export function MobileContact() {
  return <span className="mobile-contact-content">
    <strong>Want to see what's in the cards for us?</strong>
    <span>Hit me up and I will lay out a spread.</span>
    <span className="contact-icons" aria-hidden="true"><FaEnvelope /><FaGithub /><FaLinkedin /></span>
  </span>
}
