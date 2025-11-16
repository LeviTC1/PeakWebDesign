import { Button } from '@/components/ui/Button'
import styles from './CTA.module.css'

type CTAProps = {
  eyebrow?: string
  title: string
  description?: string
  primaryLabel: string
  primaryTo: string
  secondaryLabel?: string
  secondaryTo?: string
}

export const CTA = ({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
}: CTAProps) => (
  <div className={styles.ctaRoot}>
    <div className={styles.layout}>
      <div className={styles.textBlock}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h2 className={styles.title}>{title}</h2>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      <div className={styles.buttons}>
        <Button to={primaryTo} size="lg">
          {primaryLabel}
        </Button>
        {secondaryLabel && secondaryTo ? (
          <Button to={secondaryTo} variant="secondary" size="lg">
            {secondaryLabel}
          </Button>
        ) : null}
      </div>
    </div>
  </div>
)
