import styles from './PageHero.module.css'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className={`relative w-full border-b border-white/5 ${styles.section}`}>
      <div className={`mx-auto max-w-5xl px-6 py-12 md:py-14 text-center ${styles.inner}`}>
        {eyebrow ? (
          <p className={`text-xs tracking-[0.25em] text-slate-400 uppercase mb-3 ${styles.eyebrow}`}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className={`text-4xl md:text-5xl font-semibold tracking-tight mb-4 ${styles.title}`}>
          {title}
        </h1>
        {subtitle ? (
          <p className={`text-lg text-slate-300 max-w-2xl mx-auto ${styles.subtitle}`}>{subtitle}</p>
        ) : null}
      </div>
    </section>
  )
}
