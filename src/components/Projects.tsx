const projectImages = import.meta.glob('../assets/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const projects = [
  {
    title: 'Benri CMS',
    description: 'A content management system built with Rust, WebAssembly, and React.',
    image: 'benri.png'
  },
  {
    title: 'CRM for animal charity',
    description: 'A management system bringing work from eight disconnected spreadsheets into one place.',
    image: 'knzcrm.png'
  },
  {
    title: 'Charity website',
    description: 'A website for an animal charity, powered by Benri CMS.',
    image: 'knzwebsite.png'
  },
  {
    title: 'Financial Education Platform',
    description: 'A financial education platform for women with gamified learning.',
    image: 'gmc.png'
  },
]

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const image = projectImages[`../assets/${project.image}`]

  return (
    <span className="project-card-inner">
      {image ? (
        <span className="project-card-image-frame">
          <img className="project-card-image" src={image} alt={`${project.title} screenshot`} loading="lazy" />
        </span>
      ) : <span className="project-card-ornament" aria-hidden="true">✦</span>}
      <span className="project-card-copy">
        <strong className="project-card-title">{project.title}</strong>
        <span className="project-card-rule" aria-hidden="true" />
        <span className="project-card-description">{project.description}</span>
      </span>
      <span className="project-card-footer" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</span>
    </span>
  )
}

export function Projects({ visible }: { visible: boolean }) {
  return (
    <section className={`projects-section${visible ? ' is-visible' : ''}`} aria-label="Projects" aria-hidden={!visible}>
      {projects.map((project) => (
        <article className="project-card" key={project.title}>
          <ProjectCard project={project} />
        </article>
      ))}
    </section>
  )
}

export function MobileProjects() {
  return (
    <span className="mobile-projects-content">
      {projects.map((project) => (
        <span className="mobile-project" key={project.title}>
          <ProjectCard project={project} />
        </span>
      ))}
    </span>
  )
}
