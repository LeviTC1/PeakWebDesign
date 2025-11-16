import type { ComparisonMetric, PricingTier } from '@/data/pricingData'
import styles from './ComparisonTable.module.css'

type ComparisonTableProps = {
  tiers: PricingTier[]
  metrics: ComparisonMetric[]
}

const renderValue = (value: string | boolean) => {
  if (typeof value === 'boolean') {
    return (
      <span className={styles.status} aria-label={value ? 'Included' : 'Not included'}>
        <span className={value ? styles.check : styles.dash} />
      </span>
    )
  }
  return <span className={styles.status}>{value}</span>
}

export const ComparisonTable = ({ tiers, metrics }: ComparisonTableProps) => (
  <div className={styles.wrapper}>
    <table className={styles.table}>
      <thead>
        <tr className={styles.headerRow}>
          <th scope="col">Capability</th>
          {tiers.map((tier) => (
            <th key={tier.id} scope="col">
              {tier.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {metrics.map((metric) => (
          <tr key={metric.label}>
            <td className={styles.metric}>{metric.label}</td>
            {tiers.map((tier) => (
              <td key={`${metric.label}-${tier.id}`}>{renderValue(metric.values[tier.id])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
