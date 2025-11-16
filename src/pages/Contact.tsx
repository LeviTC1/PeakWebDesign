import { ChangeEvent, FormEvent, useState } from 'react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/PageHero'
import { useScrollTop } from '@/hooks/useScrollTop'
import { validateContactForm, type ContactFormValues } from '@/utils/validators'
import styles from './Contact.module.css'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? 'http://localhost:5000' : '')
const CONTACT_ENDPOINT = API_BASE ? `${API_BASE.replace(/\/$/, '')}/api/contact` : '/api/contact'

const defaultValues: ContactFormValues = {
  name: '',
  email: '',
  service: '',
  budget: '',
  message: '',
}

export const Contact = () => {
  useScrollTop()
  const [values, setValues] = useState<ContactFormValues>(defaultValues)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState<string | null>(null)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validateContactForm(values)
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>)
      return
    }

    setStatus('submitting')
    setFormError(null)

    try {
      const payload = {
        name: values.name,
        email: values.email,
        message: values.message,
        service: values.service,
        budget: values.budget,
      }

      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setStatus('success')
      setValues(defaultValues)
      setErrors({})
    } catch (error) {
      setStatus('error')
      setFormError(error instanceof Error ? error.message : 'Failed to send message.')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
        subtitle="Zero fluff. Share your goals, constraints, and deadline. We respond quickly from Whaley Bridge, High Peak."
      />
      <section className={styles.section}>
        <Container>
          <div className={styles.shell}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <label>
                Name
                <input type="text" name="name" value={values.name} onChange={handleChange} aria-invalid={!!errors.name} />
                {errors.name ? <span>{errors.name}</span> : null}
              </label>
              <label>
                Email
                <input type="email" name="email" value={values.email} onChange={handleChange} aria-invalid={!!errors.email} />
                {errors.email ? <span>{errors.email}</span> : null}
              </label>
              <label>
                Service
                <input type="text" name="service" value={values.service} onChange={handleChange} />
              </label>
              <label>
                Budget
                <input type="text" name="budget" value={values.budget} onChange={handleChange} aria-invalid={!!errors.budget} />
                {errors.budget ? <span>{errors.budget}</span> : null}
              </label>
              <label className={styles.full}>
                Project overview
                <textarea name="message" value={values.message} onChange={handleChange} aria-invalid={!!errors.message} />
                {errors.message ? <span>{errors.message}</span> : null}
              </label>
              <div className={styles.actions}>
                <Button type="submit" size="lg" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending...' : 'Submit brief'}
                </Button>
                {status === 'success' ? <p className={styles.success}>Received. Expect a response same day.</p> : null}
                {status === 'error' ? (
                  <p className={styles.error}>{formError ?? 'Something went wrong. Email levicurrington@outlook.com.'}</p>
                ) : null}
              </div>
            </form>
            <div className={styles.sidebar}>
              <p>Response times</p>
              <h3>Weekdays — 07:30 to 19:00 GMT</h3>
              <p>Where we are</p>
              <ul>
                <li>Whaley Bridge, High Peak</li>
                <li>Serving clients across the UK and beyond</li>
              </ul>
              <p>Tell us:</p>
              <ul>
                <li>Your objectives + KPIs</li>
                <li>Timeline or launch date</li>
                <li>Budget ceiling</li>
                <li>Technical stack or constraints</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
