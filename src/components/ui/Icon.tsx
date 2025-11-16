import clsx from 'clsx'
import styles from './Icon.module.css'
import arrowRight from '@/assets/icons/arrow-right.svg'
import spark from '@/assets/icons/spark.svg'
import shield from '@/assets/icons/shield.svg'

const assets = {
  arrow: arrowRight,
  spark,
  shield,
}

type IconName = keyof typeof assets

type IconProps = {
  name: IconName
  size?: 'sm' | 'md' | 'lg'
  decorative?: boolean
  className?: string
}

const sizeClass: Record<NonNullable<IconProps['size']>, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
}

export const Icon = ({ name, size = 'md', decorative = true, className }: IconProps) => (
  <img
    src={assets[name]}
    className={clsx(styles.icon, sizeClass[size], className)}
    alt={decorative ? '' : name}
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative}
  />
)
