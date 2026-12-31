import { CardCarousel } from './CardCarousel'
import { MobileCardRail } from './MobileCardRail'

const experience = [
  {
    heading: 'Co-founder & Frontend Developer — Moranapps',
    dates: '2024 – 2026',
    description: [
      'Building digital products from concept to production, taking ownership of technical decisions, architecture, development, and deployment. Working across web and mobile applications has taught me to look beyond code and understand the product as a whole.',
    ],
  },
  {
    heading: 'Frontend Software Engineer — SoftServe',
    dates: '2021 – 2023',
    description: [
      'My journey from intern to mid-level engineer in less than a year. I worked in international, cross-functional teams on large-scale enterprise applications in US healthcare and banking, gaining experience in scalable architecture, code quality, and collaborative software development.',
    ],
  },
  {
    heading: 'Board Member & Volunteer Coordinator - Koty na zakręcie',
    dates: '2026',
    description: [
      'An opportunity to put my problem-solving skills to work outside of tech. I coordinated volunteers, supported fundraising and educational initiatives, and developed a custom management system to improve the foundation\'s daily operations.',
    ],
  },
  {
    heading: 'Open Source Contributor — ZardUI',
    dates: '2026',
    description: [
      'Contributed reusable Angular and TypeScript components to an open-source UI library built within an Nx monorepo, writing unit tests and collaborating through Git-based code reviews.',
    ],
  },
]

function ExperienceCard({ item }: { item: typeof experience[number] }) {
  return (
    <span className="project-card-inner">
      <span className="project-card-ornament" aria-hidden="true">✦</span>
      <span className="project-card-copy">
        <strong className="project-card-title">{item.heading}</strong>
        <span className="experience-dates">{item.dates}</span>
        <span className="project-card-rule" aria-hidden="true" />
        <span className="experience-description">
          {item.description.map((paragraph) => <span key={paragraph}>{paragraph}</span>)}
        </span>
      </span>
      <span className="project-card-footer" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</span>
    </span>
  )
}

export function Experience({ visible }: { visible: boolean }) {
  return (
    <CardCarousel items={experience.map((item) => ({ key: item.heading, content: <ExperienceCard item={item} /> }))}
      label="Experience" sectionClassName={`experience-section${visible ? ' is-visible' : ''}`} cardClassName="experience-card" visible={visible} />
  )
}

export function MobileExperience({ swipeable = false }: { swipeable?: boolean }) {
  if (swipeable) return <MobileCardRail label="Experience" trackClassName="mobile-experience-content" infinite items={experience.map((item) => ({
      key: item.heading,
      content: <span className="mobile-experience-card"><ExperienceCard item={item} /></span>,
    }))} />

  return <span className="mobile-experience-content">
    {experience.map((item) => <span className="mobile-experience-card" key={item.heading}><ExperienceCard item={item} /></span>)}
  </span>
}
