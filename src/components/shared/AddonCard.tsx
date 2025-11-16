import type { AddonPlan } from '@/data/pricingData'
import styles from './AddonCard.module.css'

type AddonCardProps = {
  addon: AddonPlan
}

export const AddonCard = ({ addon }: AddonCardProps) => (
  <article className={styles.card}>
    <p className={styles.title}>{addon.title}</p>
    <p className={styles.price}>{addon.price}</p>
    <p className={styles.description}>{addon.description}</p>
  </article>
)
