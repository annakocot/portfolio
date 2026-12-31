import { useCallback, useEffect, useRef, useState } from 'react'
import { CardCarousel } from './CardCarousel'
import { MobileCardRail } from './MobileCardRail'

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
    image: 'moonami_gradient.png',
  },
  {
    title: 'Animal Welfare Management System',
    subtitle: 'Technology for social impact',
    description: 'A custom management system built to support the daily operations of an animal rescue foundation.',
    contribution: 'Designed around real-world challenges I encountered as a volunteer, combining my technical skills with firsthand experience in nonprofit operations.',
    image: 'knzcrm.png',
  },
]

type Project = typeof projects[number]

function ProjectDetails({ project }: { project: Project }) {
  return <>
    <span className="project-card-description">{project.description}</span>
    <span className="project-card-description">{project.contribution}</span>
    {'highlight' in project && <span className="project-card-highlight">{project.highlight}</span>}
    {'technologies' in project && <span className="project-card-technologies">{project.technologies?.map((technology) => <span key={technology}>{technology}</span>)}</span>}
    {'status' in project && <span className="project-card-status">{project.status}</span>}
    {'link' in project && <a className="project-card-link" href={project.link} target="_blank" rel="noopener noreferrer">Visit website</a>}
  </>
}

function ProjectCard({ project, flippable = false, cuePlaying = false, onCueDismiss }: { project: Project; flippable?: boolean; cuePlaying?: boolean; onCueDismiss?: () => void }) {
  const [flipped, setFlipped] = useState(false)
  const frontRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const image = project.image && projectImages[`../assets/${project.image}`]
  const picture = image && <span className="project-card-image-frame"><img className="project-card-image" src={image} alt={`${project.title} screenshot`} loading="lazy" /></span>

  if (flippable) return (
    <span className={`project-card-inner is-flippable${flipped ? ' is-flipped' : ''}${cuePlaying ? ' is-cue-playing' : ''}`}>
      <span className="project-card-flipper">
        <button ref={frontRef} className="project-card-face project-card-front" type="button" aria-label={`Show details for ${project.title}`} aria-hidden={flipped} inert={flipped} onClick={() => { onCueDismiss?.(); setFlipped(true); window.setTimeout(() => backRef.current?.focus(), 0) }}>
          <span className="project-card-ornament" aria-hidden="true">✦</span>
          {picture}
          <strong className="project-card-title">{project.title}</strong>
          <span className="project-card-subtitle">{project.subtitle}</span>
          <span className="project-card-flip-hint">View details ↻</span>
        </button>
        <span className="project-card-face project-card-back" aria-hidden={!flipped} inert={!flipped}>
          <button ref={backRef} className="project-card-flip-back" type="button" onClick={() => { setFlipped(false); window.setTimeout(() => frontRef.current?.focus(), 0) }}>↶ Front</button>
          <strong className="project-card-title">{project.title}</strong>
          <span className="project-card-rule" aria-hidden="true" />
          <ProjectDetails project={project} />
          <span className="project-card-footer" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</span>
        </span>
      </span>
      {cuePlaying && <span className="project-flip-cue" aria-hidden="true"><span className="project-flip-rays"><i /><i /><i /></span><span className="project-flip-finger">☝︎</span></span>}
    </span>
  )

  return (
    <span className="project-card-inner">
      <span className="project-card-ornament" aria-hidden="true">✦</span>
      {picture}
      <span className="project-card-copy">
        <strong className="project-card-title">{project.title}</strong>
        <span className="project-card-subtitle">{project.subtitle}</span>
        <span className="project-card-rule" aria-hidden="true" />
        <ProjectDetails project={project} />
      </span>
      <span className="project-card-footer" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</span>
    </span>
  )
}

export function Projects({ visible, cueReady }: { visible: boolean; cueReady: boolean }) {
  const [cuePlaying, setCuePlaying] = useState(false)
  const cueShown = useRef(false)
  const dismissCue = useCallback(() => { cueShown.current = true; setCuePlaying(false) }, [])

  useEffect(() => {
    if (!cueReady || cueShown.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { cueShown.current = true; return }
    const start = window.setTimeout(() => {
      if (cueShown.current) return
      cueShown.current = true
      setCuePlaying(true)
    }, 1300)
    return () => window.clearTimeout(start)
  }, [cueReady])

  useEffect(() => {
    if (!cuePlaying) return
    const end = window.setTimeout(() => setCuePlaying(false), 3200)
    return () => window.clearTimeout(end)
  }, [cuePlaying])

  return (
    <CardCarousel items={projects.map((project, index) => ({ key: project.title, content: <ProjectCard project={project} flippable cuePlaying={index === 0 && cuePlaying} onCueDismiss={dismissCue} /> }))}
      label="Projects" sectionClassName={`projects-section${visible ? ' is-visible' : ''}`} cardClassName="project-card" visible={visible} onMove={dismissCue} />
  )
}

export function MobileProjects({ swipeable = false }: { swipeable?: boolean }) {
  if (swipeable) return <MobileCardRail label="Projects" trackClassName="mobile-projects-content" items={projects.map((project) => ({
      key: project.title,
      content: <span className="mobile-project"><ProjectCard project={project} flippable /></span>,
    }))} />

  return <span className="mobile-projects-content">
    {projects.map((project) => <span className="mobile-project" key={project.title}><ProjectCard project={project} /></span>)}
  </span>
}

