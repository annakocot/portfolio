import { CardCarousel } from './CardCarousel'

const projectImages = import.meta.glob('../assets/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const projects = [
  {
    title: 'Benri CMS',
    subtitle: 'Open-source visual website builder',
    description: 'An open-source CMS that makes building websites accessible to non-technical users without sacrificing performance or extensibility.',
    contribution: 'I designed and built the platform from scratch, combining a visual drag-and-drop editor with server-side rendering and a WebAssembly extension system.',
    technologies: ['Angular', 'TypeScript', 'Rust', 'WebAssembly'],
    status: 'Open Source',
    link: 'https://benricms.com/?utm_source=chatgpt.com',
    image: 'benri.png',
  },
  {
    title: 'Girls Money App',
    subtitle: 'Financial education platform',
    description: 'An interactive learning platform helping women develop financial literacy through video courses, quizzes, challenges, and educational resources.',
    contribution: 'I built the application from scratch, including subscription management, personalised learning paths, and premium content access.',
    highlight: '3,000+ registered users (approximately)',
    technologies: ['Flutter', 'Dart', 'Stripe', 'Mux'],
    image: 'gmc.png',
  },
  {
    title: 'Moonami',
    subtitle: 'Where technology meets astrology',
    description: 'A mobile application combining personalised astrological insights, lunar cycles, and menstrual cycle tracking.',
    contribution: 'A passion project that brings together my interest in astrology and software engineering, including astronomical calculations and personalised transit analysis.',
    technologies: ['Flutter', 'Node.js', 'TypeScript', 'Swiss Ephemeris'],
    status: 'In development',
  },
  {
    title: 'Animal Welfare Management System',
    subtitle: 'Technology for social impact',
    description: 'A custom management system built to support the daily operations of an animal rescue foundation.',
    contribution: 'Designed around real-world challenges I encountered as a volunteer, combining my technical skills with firsthand experience in nonprofit operations.',
    image: 'knzcrm.png',
  },
]

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const image = project.image && projectImages[`../assets/${project.image}`]

  return (
    <span className="project-card-inner">
      {image ? (
        <span className="project-card-image-frame">
          <img className="project-card-image" src={image} alt={`${project.title} screenshot`} loading="lazy" />
        </span>
      ) : <span className="project-card-ornament" aria-hidden="true">✦</span>}
      <span className="project-card-copy">
        <strong className="project-card-title">{project.title}</strong>
        <span className="project-card-subtitle">{project.subtitle}</span>
        <span className="project-card-rule" aria-hidden="true" />
        <span className="project-card-description">{project.description}</span>
        <span className="project-card-description">{project.contribution}</span>
        {'highlight' in project && <span className="project-card-highlight">{project.highlight}</span>}
        {'technologies' in project && <span className="project-card-technologies">{project.technologies?.map((technology) => <span key={technology}>{technology}</span>)}</span>}
        {'status' in project && <span className="project-card-status">{project.status}</span>}
        {'link' in project && <a className="project-card-link" href={project.link} target="_blank" rel="noopener noreferrer">Visit website</a>}
      </span>
      <span className="project-card-footer" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</span>
    </span>
  )
}

export function Projects({ visible }: { visible: boolean }) {
  return (
    <CardCarousel items={projects.map((project) => ({ key: project.title, content: <ProjectCard project={project} /> }))}
      label="Projects" sectionClassName={`projects-section${visible ? ' is-visible' : ''}`} cardClassName="project-card" visible={visible} />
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

