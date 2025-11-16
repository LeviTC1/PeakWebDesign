import styles from './PricingTable.module.css'
import { Button } from '../ui/Button'

export type PricingPlan = {
  name: string
  tagline: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}

type PricingTableProps = {
  plans: PricingPlan[]
  compact?: boolean
}

export const PricingTable = ({ plans, compact }: PricingTableProps) => (
  <div className={compact ? styles.strip : styles.grid}>
    {plans.map((plan) => (
      <article key={plan.name} className={styles.card} data-highlighted={plan.highlighted}>
        <div>
          <p className={styles.eyebrow}>{plan.tagline}</p>
          <h3>{plan.name}</h3>
          <p className={styles.price}>{plan.price}</p>
          <p className={styles.description}>{plan.description}</p>
        </div>
        <ul className={styles.list}>
          {plan.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <Button to="/contact" variant={plan.highlighted ? 'primary' : 'secondary'} size="md">
          Enquire now
        </Button>
      </article>
    ))}
  </div>
)
