import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Card.module.css'

type CardProps = {
  title: string
  description: string
  eyebrow?: string
  icon?: ReactNode
  highlight?: boolean
  footer?: React.ReactNode
  align?: 'start' | 'center'
  children?: React.ReactNode
  className?: string
}

export const Card = ({
  title,
  description,
  eyebrow,
  icon,
  highlight,
  footer,
  align = 'start',
  children,
  className,
}: CardProps) => (
  <article className={clsx(styles.card, highlight && styles.highlight, styles[align], className)}>
    <div className={styles.frame}>
      <div className={styles.surface} />
    </div>
    {icon ? <div className={styles.icon}>{icon}</div> : null}
    {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
    <h3>{title}</h3>
    <p className={styles.description}>{description}</p>
    {children}
    {footer ? <div className={styles.footer}>{footer}</div> : null}
  </article>
)
