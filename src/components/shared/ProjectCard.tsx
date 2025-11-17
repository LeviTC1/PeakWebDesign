import clsx from 'clsx'
import type { Project } from '@/data/projects'
import styles from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
  className?: string
}

export const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const content = (
    <>
      <p className={styles.category}>{project.category}</p>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.subtitle}>{project.subtitle}</p>
      {project.image ? (
        <div className={styles.media}>
          <img src={project.image} alt={`${project.title} mockup`} />
        </div>
      ) : null}
      <div>
        <p className={styles.label}>The Challenge</p>
        <p className={styles.paragraph}>{project.challenge}</p>
      </div>
      <div>
        <p className={styles.label}>The Solution</p>
        <ul className={styles.list}>
          {project.solution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className={styles.label}>The Outcome</p>
        <p className={styles.paragraph}>{project.outcome}</p>
      </div>
    </>
  )

  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(styles.card, styles.clickable, className)}
      >
        {content}
      </a>
    )
  }

  return <article className={clsx(styles.card, className)}>{content}</article>
}
