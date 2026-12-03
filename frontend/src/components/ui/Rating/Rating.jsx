import styles from './Rating.module.scss'

export function Rating({ value, max = 5 }) {
  const rounded = Math.round(value)

  return (
    <span className={styles.rating} aria-label={`Оцінка ${value} з ${max}`}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className={index < rounded ? styles.filled : styles.empty}>
          ★
        </span>
      ))}
    </span>
  )
}
