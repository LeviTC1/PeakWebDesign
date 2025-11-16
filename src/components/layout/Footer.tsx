import { NavLink } from 'react-router-dom'
import styles from './Footer.module.css'
import { Container } from './Container'
import logoMark from '@/assets/logo/logo-mark.svg'

const columns = [
  {
    title: 'Studio',
    links: [
      { label: 'About', path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Portfolio', path: '/portfolio' },
    ],
  },
  {
    title: 'Engagement',
    links: [
      { label: 'Pricing', path: '/pricing' },
      { label: 'Contact', path: '/contact' },
    ],
  },
]

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.gridSheen} aria-hidden="true" />
    <Container className={styles.inner}>
      <div className={styles.brand}>
        <img src={logoMark} alt="Peak Web Studio mark" />
        <p>
          Precision-built web experiences engineered from Whaley Bridge, High Peak with the restraint, rigour, and
          polish of the world's most admired brands.
        </p>
      </div>
      <div className={styles.columns}>
        {columns.map((column) => (
          <div key={column.title}>
            <p className={styles.columnTitle}>{column.title}</p>
            <ul>
              {column.links.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path}>{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className={styles.columnTitle}>Contact</p>
          <ul>
            <li>
              <a href="mailto:levicurrington@outlook.com">levicurrington@outlook.com</a>
            </li>
            <li>
              <span>Whaley Bridge, High Peak</span>
            </li>
            <li>
              <span>07930657337</span>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Peak Web Studio. All rights reserved.</span>
        <span>Headquartered in Whaley Bridge, High Peak — serving clients worldwide.</span>
      </div>
    </Container>
  </footer>
)
