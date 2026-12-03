import styles from './ErrorMessage.module.scss'

export function ErrorMessage({ error, onRetry }) {
  return (
    <div className={styles.error} role="alert">
      <p>{error?.message ?? 'Сталася невідома помилка'}</p>
      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  )
}
