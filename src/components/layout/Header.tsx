import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Button } from '../ui/Button'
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

  useEffect(() => {
    if (open) {
      setOpen(false)
    }
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [open])

  return (
    <>
      <header className={styles.shell}>
        <div className={styles.blur} aria-hidden="true" />
        <div className={styles.inner}>
          <NavLink to="/" className={styles.brand} aria-label="Peak Web Studio, home">
            <img src={logo} alt="Peak Web Studio" />
          </NavLink>

          <nav className={styles.desktopNav}>
            {navigation.map((link) => (
              <NavLink key={link.path} to={link.path} className={({ isActive }) => clsx(styles.link, isActive && styles.active)}>
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <Button to="/contact" size="sm">
              Start a brief
            </Button>
          </div>

          <button
            className={clsx(styles.menu, open && styles.menuOpen)}
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <svg className={styles.menuIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={open ? 'M6 6l12 12M18 6l-12 12' : 'M4 7h16M4 12h16M4 17h16'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <aside className={clsx(styles.drawer, open && styles.drawerOpen)} aria-hidden={!open}>
        <div className={clsx(styles.drawerPanel, open && styles.drawerPanelOpen)}>
          <button className={styles.closeButton} aria-label="Close navigation" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className={styles.drawerContent}>
            <nav className={styles.mobileNav}>
              {navigation.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => clsx(styles.mobileLink, isActive && styles.mobileActive)}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className={styles.mobileCtas}>
              <Button to="/contact" size="sm" variant="secondary" onClick={() => setOpen(false)}>
                Start a brief
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
