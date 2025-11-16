import styles from './FeatureGrid.module.css'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export type Feature = {
  title: string
  description: string
  badge: string
  detail?: string
  emphasize?: boolean
}

type FeatureGridProps = {
  features: Feature[]
}

export const FeatureGrid = ({ features }: FeatureGridProps) => (
  <div className={styles.grid}>
    {features.map((feature) => (
      <Card
        key={feature.title}
        title={feature.title}
        description={feature.description}
        eyebrow={feature.badge}
        highlight={feature.emphasize}
        icon={<Icon name={feature.emphasize ? 'shield' : 'spark'} />}
        className={styles.card}
      >
        {feature.detail ? <p className={styles.detail}>{feature.detail}</p> : null}
      </Card>
    ))}
  </div>
)
