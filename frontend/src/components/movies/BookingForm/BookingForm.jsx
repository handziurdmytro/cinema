import { useForm } from '@/hooks/useForm'
import { formatPrice } from '@/utils/format'
import { validateBooking } from '@/utils/validation'
import styles from './BookingForm.module.scss'

const INITIAL_VALUES = { name: '', email: '', phone: '' }

const FIELDS = [
  { name: 'name', label: 'Імʼя', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Електронна пошта', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' },
]

export function BookingForm({ seatsCount, total, onSubmit }) {
  const { values, errors, submitError, handleChange, handleSubmit } = useForm(
    INITIAL_VALUES,
    validateBooking,
  )

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {FIELDS.map((field) => (
        <label key={field.name} className={styles.label}>
          {field.label}
          <input
            className={styles.field}
            type={field.type}
            name={field.name}
            autoComplete={field.autoComplete}
            value={values[field.name]}
            onChange={handleChange}
            aria-invalid={Boolean(errors[field.name])}
          />
          {errors[field.name] && <span className={styles.error}>{errors[field.name]}</span>}
        </label>
      ))}

      <p className={styles.total}>
        Місць: {seatsCount} · До сплати: <strong>{formatPrice(total)}</strong>
      </p>

      {submitError && <p className={styles.error}>{submitError}</p>}

      <button type="submit" className={styles.submit} disabled={seatsCount === 0}>
        Оплатити
      </button>
    </form>
  )
}
