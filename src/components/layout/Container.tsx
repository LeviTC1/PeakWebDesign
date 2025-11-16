import type { PropsWithChildren } from 'react'
import clsx from 'clsx'
import styles from './Container.module.css'

type ContainerProps = PropsWithChildren<{
  width?: 'default' | 'narrow' | 'full'
  className?: string
}>

const sizeClass: Record<NonNullable<ContainerProps['width']>, string> = {
  default: '',
  narrow: styles.narrow,
  full: styles.full,
}

export const Container = ({ children, width = 'default', className }: ContainerProps) => (
  <div className={clsx(styles.container, sizeClass[width], className)}>{children}</div>
)
