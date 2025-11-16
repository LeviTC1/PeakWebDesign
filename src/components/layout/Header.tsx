import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Container } from './Container'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { useTheme } from '@/context/ThemeContext'
import logo from '@/assets/logo/logo-header.svg'
import styles from './Header.module.css'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
]

export const Header = () => {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { mode, toggleMode } = useTheme()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className={styles.shell}>
      <div className={styles.blur} aria-hidden="true" />
      <Container className={styles.inner}>
        <NavLink to="/" className={styles.brand} aria-label="Peak Web Studio, home">
          <img src={logo} alt="Peak Web Studio" />
        </NavLink>

        <nav className={clsx(styles.nav, open && styles.navOpen)}>
          {navigation.map((link) => (
            <NavLink key={link.path} to={link.path} className={({ isActive }) => clsx(styles.link, isActive && styles.active)}>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button className={styles.themeToggle} onClick={toggleMode} aria-label="Toggle midnight / lunar mode">
            <Icon name="spark" size="sm" />
            <span>{mode === 'midnight' ? 'Lunar' : 'Midnight'}</span>
          </button>
          <Button to="/contact" size="sm">
            Start a brief
          </Button>
        </div>

        <button
          className={clsx(styles.menu, open && styles.menuOpen)}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>
      </Container>
    </header>
  )
}
