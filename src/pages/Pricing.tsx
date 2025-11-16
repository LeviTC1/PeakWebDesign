import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { useScrollTop } from '@/hooks/useScrollTop'
import { PricingCard } from '@/components/shared/PricingCard'
import { ComparisonTable } from '@/components/shared/ComparisonTable'
import { AddonCard } from '@/components/shared/AddonCard'
import { maintenancePlans, pricingTiers, comparisonMatrix } from '@/data/pricingData'
import { CTA } from '@/components/shared/CTA'
import { PageHero } from '@/components/PageHero'
import styles from './Pricing.module.css'

export const Pricing = () => {
  useScrollTop()

  return (
    <div className={styles.page}>
      <PageHero
        eyebrow="Investment"
        title="Transparent, Straightforward Pricing"
        subtitle="Simple tiers built for real businesses – no nonsense, no surprises."
      />

      <section className={styles.tiers}>
        <Container>
          <div className={styles.tierGrid}>
            {pricingTiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.comparison}>
        <Container>
          <div className={styles.sectionHeader}>
            <h2>Side-by-side comparison</h2>
            <p>See exactly what each tier delivers before you commit.</p>
          </div>
          <ComparisonTable tiers={pricingTiers} metrics={comparisonMatrix} />
        </Container>
      </section>

      <section className={styles.addons}>
        <Container>
          <div className={styles.sectionHeader}>
            <h2>Maintenance &amp; Support</h2>
            <p>Add ongoing care to any website engagement.</p>
          </div>
          <div className={styles.addonGrid}>
            {maintenancePlans.map((addon) => (
              <AddonCard key={addon.title} addon={addon} />
            ))}
          </div>
          <div className={styles.addonCta}>
            <Button to="/contact" variant="ghost">
              Add maintenance to any plan
            </Button>
          </div>
        </Container>
      </section>

      <section className={styles.finalCta}>
        <Container>
          <CTA
            eyebrow="Next steps"
            title="Ready to get started?"
            description="Share your goals, timeline, and any reference sites. We’ll reply with a tailored plan within 24 hours."
            primaryLabel="Tell me about your project"
            primaryTo="/contact"
          />
        </Container>
      </section>
    </div>
  )
}
