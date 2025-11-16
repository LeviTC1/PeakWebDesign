import styles from './FAQ.module.css'

export type FaqItem = {
  question: string
  answer: string
}

type FAQProps = {
  items: FaqItem[]
}

export const FAQ = ({ items }: FAQProps) => (
  <div className={styles.accordion}>
    {items.map((item, index) => (
      <details key={item.question} className={styles.item} open={index === 0}>
        <summary className={styles.summary}>
          <span>{item.question}</span>
          <span className={styles.plus}>+</span>
        </summary>
        <p className={styles.answer}>{item.answer}</p>
      </details>
    ))}
  </div>
)
