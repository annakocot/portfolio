import { CardCarousel } from './CardCarousel'

const experience = [
  {
    heading: 'Co-founder & Frontend Developer — Moranapps',
    dates: '2024 – 2026',
    description: [
      'Owned end-to-end software delivery, translating ambiguous client requirements into product specifications, UI/UX designs, and iterative production releases.',
    ],
  },
  {
    heading: 'Frontend Software Engineer — SoftServe',
    dates: '2021 – 2023',
    description: [
      'Developed and maintained modular enterprise frontends using Angular, TypeScript, RxJS, Nx, and microfrontend architecture.',
      'Migrated two legacy systems to modern frontend architectures while preserving business logic and service integrations.',
      'Ensured software quality through unit testing, SonarQube, peer code reviews, and cross-functional collaboration.',
      'Promoted from intern to Mid Frontend Developer in under 12 months.',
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

export function MobileExperience() {
  return (
    <span className="mobile-experience-content">
      {experience.map((item) => (
        <span className="mobile-experience-card" key={item.heading}>
          <ExperienceCard item={item} />
        </span>
      ))}
    </span>
  )
}
