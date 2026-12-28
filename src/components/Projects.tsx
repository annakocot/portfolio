const projects = [1, 2, 3, 4].map((number) => ({
  title: `Project title ${number}`,
  description: 'Project description placeholder.',
}))

export function Projects({ visible }: { visible: boolean }) {
  return (
      <section className={`projects-section${visible ? ' is-visible' : ''}`} aria-label="Projects" aria-hidden={!visible}>
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image">Image placeholder</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </section>
  )
}

export function MobileProjects() {
  return (
<span className="mobile-projects-content">
                        {projects.map((project) => <span className="mobile-project" key={project.title}>
                          <span className="mobile-project-image">Image</span>
                          <strong>{project.title}</strong>
                          <span>{project.description}</span>
                        </span>)}
                      </span>
  )
}
