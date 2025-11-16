import clsx from 'clsx'
import type { PropsWithChildren, ReactNode } from 'react'
import { Container } from '../layout/Container'
import styles from './Section.module.css'

type SectionProps = PropsWithChildren<{
  title: string
  subtitle?: string
  alignment?: 'start' | 'center' | 'end'
  eyebrow?: string
  id?: string
  actions?: ReactNode
}>

const alignmentMap: Record<NonNullable<SectionProps['alignment']>, string> = {
  start: styles.start,
  center: styles.center,
  end: styles.end,
}

export const Section = ({
  title,
  subtitle,
  alignment = 'start',
  eyebrow,
  id,
  actions,
  children,
}: SectionProps) => (
  <section id={id} className={styles.section}>
    <Container className={styles.container}>
      <header className={clsx(styles.header, alignmentMap[alignment])}>
        <div>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h2>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </header>
      <div className={styles.content}>{children}</div>
    </Container>
  </section>
)
