const technologies = ['TypeScript', 'JavaScript', 'React', 'Angular', 'RxJS', 'HTML', 'CSS/SCSS', 'Nx', 'Flutter', 'REST APIs']

export function Technologies({ visible }: { visible: boolean }) {
  return (
      <section className={`technologies-section${visible ? ' is-visible' : ''}`} aria-label="Technologies" aria-hidden={!visible}>
        <div className="crystal-ball">
          <div className="crystal-glow" aria-hidden="true" />
          {technologies.map((technology) => <span className="floating-technology" key={technology}>{technology}</span>)}
        </div>
        <div className="crystal-stand" aria-hidden="true" />
      </section>
  )
}

export function MobileTechnologies() {
  return (
<span className="mobile-technologies-content">
                        <span className="crystal-ball">
                          <span className="crystal-glow" aria-hidden="true" />
                          {technologies.map((technology) => <span className="floating-technology" key={technology}>{technology}</span>)}
                        </span>
                        <span className="crystal-stand" aria-hidden="true" />
                      </span>
  )
}
