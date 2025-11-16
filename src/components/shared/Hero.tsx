import styles from './Hero.module.css'
import { Container } from '../layout/Container'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

export const Hero = () => (
  <section className={styles.hero}>
    <div className="grid-sheen" aria-hidden="true" />
    <Container className={styles.inner}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Peak precision</p>
        <h1>Peak Web Studio. Clean websites built with zero stress.</h1>
        <p className={styles.lede}>
          Based in Whaley Bridge, High Peak, we craft calm, premium marketing sites for teams who want clarity, polish,
          and a seamless process from idea to launch.
        </p>
        <div className={styles.actions}>
          <Button to="/contact" size="lg">
            Start your project
          </Button>
          <Button to="/portfolio" variant="secondary" icon={<Icon name="arrow" size="sm" decorative={false} />} size="lg">
            View portfolio
          </Button>
        </div>
      </div>
    </Container>
  </section>
)
