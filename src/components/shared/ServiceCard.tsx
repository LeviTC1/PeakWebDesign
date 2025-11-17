import type { Service } from '@/data/servicesData'
import styles from './ServiceCard.module.css'

type ServiceCardProps = {
  service: Service
}

export const ServiceCard = ({ service }: ServiceCardProps) => (
  <article className={styles.card}>
    <div className={styles.content}>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.description}>{service.description}</p>
      <ul className={styles.includes}>
        {service.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
    <p className={styles.bestFor}>{service.bestFor}</p>
  </article>
)
