import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import styles from './ErrorPage.module.scss'

export function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Під час роботи сторінки сталася помилка. Спробуйте оновити сторінку.'

  return (
    <div className={styles.page} role="alert">
      <h1>Щось пішло не так</h1>
      <p>{message}</p>
      <Link to="/" className={styles.link}>
        На головну
      </Link>
    </div>
  )
}
