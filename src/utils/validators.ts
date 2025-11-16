export type ContactFormValues = {
  name: string
  email: string
  service?: string
  budget?: string
  message: string
}

const emailPattern =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i

export const isEmailValid = (value: string) => emailPattern.test(value.trim())

export const validateContactForm = (values: ContactFormValues) => {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {}

  if (!values.name?.trim()) {
    errors.name = 'Name is required.'
  }

  if (!values.email?.trim() || !isEmailValid(values.email)) {
    errors.email = 'Enter a valid email.'
  }

  if (!values.message?.trim() || values.message.trim().length < 20) {
    errors.message = 'Share at least 20 characters so we understand the brief.'
  }

  if (values.budget && !/^[0-9kK+$\s]+$/.test(values.budget.trim())) {
    errors.budget = 'Use numbers only for budgets.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
