import { Section } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/layout/Container'
import { PageHero } from '@/components/PageHero'
import { useScrollTop } from '@/hooks/useScrollTop'
import styles from './About.module.css'

const values = [
  {
    title: 'Rigour over rush',
    description: 'We remove anything superfluous. Every component earns its place through clarity and use.',
  },
  {
    title: 'Production discipline',
    description: 'Design and engineering operate as one discipline. Animations, copy, and code ship together.',
  },
  {
    title: 'Partnership mindset',
    description: 'We integrate with your internal team, tooling, and workflows with zero friction.',
  },
]

const stack = [
  'React + TypeScript',
  'Vite',
  'Framer Motion',
  'GSAP',
  'Directus / Sanity',
  'Resend',
  'Nodemailer',
  'Render',
  'Vercel',
]

const process = [
  {
    phase: '01 - Discover',
    detail: 'Audit existing systems, define metrics, gather references, and architect the experience.',
  },
  {
    phase: '02 - Design',
    detail: 'Create high fidelity flows, motion experiments, and content frameworks.',
  },
  {
    phase: '03 - Build',
    detail: 'Implement pixel-perfect, accessible, and maintainable systems with obsessive QA.',
  },
  {
    phase: '04 - Launch + Support',
    detail: 'Deploy, monitor, tune performance, and train your team to own the system.',
  },
]

export const About = () => {
  useScrollTop()

  return (
    <>
      <PageHero
        eyebrow="About"
        title="The studio"
        subtitle="Based in Whaley Bridge, High Peak and working globally. Peak Web Studio operates like a covert special-operations team — small, precise, relentlessly efficient."
      />

      <section className={styles.storySection}>
        <Container>
          <div className={styles.story}>
            <p>
              We build for founders and teams that expect meticulous craft and multi-disciplinary thinking. Engagements are intentionally limited so every project receives absolute attention from strategy to deployment, whether the work happens a few streets away in Whaley Bridge or across borders.
            </p>
            <p>
              Peak Web Studio draws from hospitality, aerospace, and product design to create experiences that feel confident, calm, and inevitable. There are no distracting gimmicks — just clear interactions, cinematic motion, and impeccable polish rooted in the High Peak.
            </p>
          </div>
        </Container>
      </section>

      <Section title="Values" subtitle="Our principles are simple and non-negotiable.">
        <div className={styles.values}>
          {values.map((value) => (
            <Card key={value.title} title={value.title} description={value.description} className={styles.valueCard} />
          ))}
        </div>
      </Section>

      <Section title="Tech + tooling" subtitle="Performance, maintainability, and deployment ready from day zero.">
        <Container>
          <ul className={styles.stack}>
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section title="Process" subtitle="Transparent and time-boxed. Every milestone is documented.">
        <div className={styles.process}>
          {process.map((stage) => (
            <div key={stage.phase}>
              <p className={styles.phase}>{stage.phase}</p>
              <p>{stage.detail}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
