import { Hero } from '@/components/shared/Hero'
import { Section } from '@/components/ui/Section'
import { FeatureGrid } from '@/components/shared/FeatureGrid'
import { FAQ } from '@/components/shared/FAQ'
import { useScrollTop } from '@/hooks/useScrollTop'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { PricingCard } from '@/components/shared/PricingCard'
import { pricingTiers } from '@/data/pricingData'
import { ProjectCard } from '@/components/shared/ProjectCard'
import { projects as portfolioProjects } from '@/data/projects'
import { CTA } from '@/components/shared/CTA'
import styles from './Home.module.css'

const serviceHighlights = [
  {
    title: 'Interface + product sites',
    description: 'Launch products with layered interactions, cinematic scrolling, and modular CMS blocks.',
    badge: 'Product',
    emphasize: true,
    detail: 'WebGL, Framer Motion, headless CMS',
  },
  {
    title: 'Marketing ecosystems',
    description: 'Campaign microsites, email capture, rich insight dashboards and conversion sequences.',
    badge: 'Growth',
  },
  {
    title: 'Operations portals',
    description: 'Streamline service businesses with bespoke quoting flows, secure portals, and automation.',
    badge: 'Ops',
  },
]

const faqItems = [
  {
    question: 'How quickly can Peak Web Studio begin?',
    answer:
      'Discovery sessions can usually begin within 10 business days. Production start depends on the project scope and typically follows immediately after a signed statement of work.',
  },
  {
    question: 'Do you work with existing brand guidelines?',
    answer:
      'Yes. We work alongside internal brand and marketing teams to extend your existing guidelines into motion, interaction, and digital systems.',
  },
  {
    question: 'Which industries do you specialise in?',
    answer:
      'Premium services, technology, architecture, sustainability, mobility, aerospace, and AI. Our focus is on category-defining digital experiences.',
  },
]

export const Home = () => {
  useScrollTop()

  return (
    <>
      <Hero />
      <Section
        title="Precision engineered services"
        subtitle="Every build is a custom commission. No off-the-shelf templates, no shortcuts, no compromises."
      >
        <FeatureGrid features={serviceHighlights} />
      </Section>

      <Section title="Selected work" subtitle="Representative previews. Full case studies are shared during discovery." alignment="center">
        <div className={styles.portfolioGrid}>
          {portfolioProjects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section title="Engagement models" subtitle="Choose a tier, or tailor a hybrid retainer.">
        <div className={styles.pricingGrid}>
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      </Section>

      <Section title="Clarity before commitment" subtitle="Every engagement starts with transparency, calendars, and technical diligence.">
        <FAQ items={faqItems} />
      </Section>

      <section className={styles.finalCta}>
        <Container>
          <CTA
            eyebrow="Next steps"
            title="Tell Peak Web Studio about your next launch."
            description="Share your objectives, timeline, and tech stack. Expect a response from Whaley Bridge, High Peak the same day."
            primaryLabel="Submit a brief"
            primaryTo="/contact"
            secondaryLabel="Learn about the studio"
            secondaryTo="/about"
          />
        </Container>
      </section>
    </>
  )
}

