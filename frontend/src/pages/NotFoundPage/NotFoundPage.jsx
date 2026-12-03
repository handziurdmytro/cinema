import { Link } from 'react-router'
import styles from './NotFoundPage.module.scss'

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <h1>404</h1>
      <p>Такої сторінки не існує.</p>
      <Link to="/" className={styles.link}>
        На головну
      </Link>
    </div>
  )
}
