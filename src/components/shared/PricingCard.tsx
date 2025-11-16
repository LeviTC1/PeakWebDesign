import clsx from 'clsx'
import { Button } from '@/components/ui/Button'
import type { PricingTier } from '@/data/pricingData'
import styles from './PricingCard.module.css'

type PricingCardProps = {
  tier: PricingTier
}

export const PricingCard = ({ tier }: PricingCardProps) => (
  <article className={clsx(styles.card)} data-highlight={tier.highlight}>
    <p className={styles.label}>{tier.label}</p>
    <p className={styles.price}>{tier.price}</p>
    <p className={styles.description}>{tier.description}</p>
    {tier.footnote ? <p className={styles.footnote}>{tier.footnote}</p> : null}
    <ul className={styles.features}>
      {tier.features.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
    <div className={styles.cta}>
      <Button to="/contact" size="lg" variant={tier.highlight ? 'primary' : 'secondary'}>
        Enquire now
      </Button>
    </div>
  </article>
)
