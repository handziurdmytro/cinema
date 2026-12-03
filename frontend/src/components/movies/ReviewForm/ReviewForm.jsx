import { useForm } from '@/hooks/useForm'
import { validateReview } from '@/utils/validation'
import styles from './ReviewForm.module.scss'

const INITIAL_VALUES = { author: '', rating: '', text: '' }

export function ReviewForm({ onSubmit }) {
  const { values, errors, submitError, handleChange, handleSubmit, reset } = useForm(
    INITIAL_VALUES,
    validateReview,
  )

  const submitReview = (review) => {
    onSubmit({ ...review, rating: Number(review.rating) })
    reset()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(submitReview)} noValidate>
      <h3>Залишити відгук</h3>

      <div className={styles.row}>
        <label className={styles.label}>
          Імʼя
          <input
            className={styles.field}
            name="author"
            value={values.author}
            onChange={handleChange}
            aria-invalid={Boolean(errors.author)}
          />
          {errors.author && <span className={styles.error}>{errors.author}</span>}
        </label>

        <label className={styles.label}>
          Оцінка
          <select
            className={styles.field}
            name="rating"
            value={values.rating}
            onChange={handleChange}
            aria-invalid={Boolean(errors.rating)}
          >
            <option value="">Оберіть</option>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {'★'.repeat(value)}
              </option>
            ))}
          </select>
          {errors.rating && <span className={styles.error}>{errors.rating}</span>}
        </label>
      </div>

      <label className={styles.label}>
        Відгук
        <textarea
          className={styles.field}
          name="text"
          rows={4}
          maxLength={1000}
          value={values.text}
          onChange={handleChange}
          aria-invalid={Boolean(errors.text)}
        />
        {errors.text && <span className={styles.error}>{errors.text}</span>}
      </label>

      {submitError && <p className={styles.error}>{submitError}</p>}

      <button type="submit" className={styles.submit}>
        Надіслати
      </button>
    </form>
  )
}
