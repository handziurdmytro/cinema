const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s()-]{10,18}$/

export function validateBooking({ name, email, phone }) {
  const errors = {}

  if (name.trim().length < 2) {
    errors.name = 'Вкажіть імʼя (щонайменше 2 символи)'
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Вкажіть коректну електронну пошту'
  }
  if (!PHONE_PATTERN.test(phone.trim())) {
    errors.phone = 'Вкажіть номер телефону, наприклад +380 67 123 45 67'
  }

  return errors
}

export function validateReview({ author, rating, text }) {
  const errors = {}

  if (author.trim().length < 2) {
    errors.author = 'Вкажіть імʼя (щонайменше 2 символи)'
  }
  if (!rating) {
    errors.rating = 'Поставте оцінку'
  }
  if (text.trim().length < 10) {
    errors.text = 'Відгук має містити щонайменше 10 символів'
  }
  if (text.length > 1000) {
    errors.text = 'Відгук не може бути довшим за 1000 символів'
  }

  return errors
}
