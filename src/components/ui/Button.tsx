import type { PropsWithChildren, MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import styles from './Button.module.css'

type ButtonVariants = 'primary' | 'secondary' | 'ghost'
type ButtonSizes = 'sm' | 'md' | 'lg'

type ButtonProps = PropsWithChildren<{
  variant?: ButtonVariants
  size?: ButtonSizes
  to?: string
  icon?: React.ReactNode
  className?: string
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
  disabled?: boolean
  ariaLabel?: string
  type?: 'button' | 'submit' | 'reset'
}>

const sizeClass: Record<ButtonSizes, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
}

const variantClass: Record<ButtonVariants, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  icon,
  className,
  onClick,
  disabled,
  ariaLabel,
  type = 'button',
}: ButtonProps) => {
  const btnClass = clsx(styles.button, variantClass[variant], sizeClass[size], className, icon && styles.withIcon)
  const handleLinkClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const handleButtonClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }
  const content = (
    <>
      <span>{children}</span>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
    </>
  )

  if (to) {
    return (
      <Link
        className={clsx(btnClass, disabled && styles.disabled)}
        to={to}
        onClick={handleLinkClick}
        aria-label={ariaLabel}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        data-disabled={disabled}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      className={btnClass}
      type={type}
      onClick={handleButtonClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-disabled={disabled}
    >
      {content}
    </button>
  )
}
