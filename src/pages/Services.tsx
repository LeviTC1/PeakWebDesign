import { Container } from '@/components/layout/Container'
import { useScrollTop } from '@/hooks/useScrollTop'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { services, serviceAddons } from '@/data/servicesData'
import { CTA } from '@/components/shared/CTA'
import { PageHero } from '@/components/PageHero'
import styles from './Services.module.css'

export const Services = () => {
  useScrollTop()

  return (
    <div className={styles.page}>
      <PageHero
        eyebrow="Services"
        title="Services"
        subtitle="Clean, modern websites built with clarity and purpose from Whaley Bridge, High Peak."
      />

      <section className={styles.gridSection}>
        <Container>
          <div className={styles.grid}>
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.addonsSection}>
        <Container>
          <div className={styles.addonsHeader}>
            <h2>Optional add-ons</h2>
            <p>Calm enhancements that keep your site clear, current, and useful.</p>
          </div>
          <div className={styles.addonList}>
            {serviceAddons.map((addon) => (
              <article key={addon.title} className={styles.addonCard}>
                <p className={styles.addonTitle}>{addon.title}</p>
                <p className={styles.addonDescription}>{addon.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.ctaSection}>
        <Container>
          <CTA
            eyebrow="Next steps"
            title="Ready to start your project?"
            description="Share what you need and we’ll respond with a calm, clear plan from Whaley Bridge, High Peak."
            primaryLabel="Get in touch"
            primaryTo="/contact"
          />
        </Container>
      </section>
    </div>
  )
}
