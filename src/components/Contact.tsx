import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa"

export function Contact({ visible }: { visible: boolean }) {
  return <section className={`simple-section${visible ? ' is-visible' : ''}`} aria-label="Contact" aria-hidden={!visible}>
    <h1>Want to see what's in the cards for us?</h1>
    <p>Hit me up and I will lay out a spread. </p>
    <p>annakocot23@gmail.com</p>
    <div className="contact-icons">
      <a target="blank" href="https://github.com/annakocot">
        <FaGithub className="contact-icon" />
      </a>
      <a target="blank" href="https://www.linkedin.com/in/anna-kocot/">
        <FaLinkedin className="contact-icon"/>
      </a>
    </div>

  </section>
}

export function MobileContact() {
  return <span className="mobile-contact-content">
    <strong>Want to see what's in the cards for us?</strong>
    <span>Hit me up and I will lay out a spread.</span>
        <p>annakocot23@gmail.com</p>
    <span className="contact-icons" aria-hidden="true">

      <a target="blank" href="https://github.com/annakocot">
        <FaGithub className="contact-icon" />
      </a>
      <a target="blank" href="https://www.linkedin.com/in/anna-kocot/">
        <FaLinkedin className="contact-icon"/>
      </a>
    </span>
  </span>
}
