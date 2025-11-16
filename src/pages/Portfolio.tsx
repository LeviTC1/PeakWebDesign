import { Container } from '@/components/layout/Container'
import { useScrollTop } from '@/hooks/useScrollTop'
import { ProjectCard } from '@/components/shared/ProjectCard'
import { projects } from '@/data/projects'
import { CTA } from '@/components/shared/CTA'
import { PageHero } from '@/components/PageHero'
import styles from './Portfolio.module.css'

export const Portfolio = () => {
  useScrollTop()

  return (
    <div className={styles.page}>
      <PageHero
        eyebrow="Selected Work"
        title="Selected Work"
        subtitle="A curated look at recent builds — simple, functional, and built to perform."
      />

      <section className={styles.gridSection}>
        <Container>
          <div className={styles.grid}>
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.ctaSection}>
        <Container>
          <CTA
            eyebrow="Private walkthroughs"
            title="Want to see more? Book a guided portfolio tour."
            primaryLabel="Schedule a tour"
            primaryTo="/contact"
          />
        </Container>
      </section>
    </div>
  )
}
