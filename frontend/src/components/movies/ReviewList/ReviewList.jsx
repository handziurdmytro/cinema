import { Rating } from '@/components/ui/Rating/Rating'
import { formatDate } from '@/utils/format'
import styles from './ReviewList.module.scss'

export function ReviewList({ reviews }) {
  if (reviews.length === 0) {
    return <p className={styles.empty}>Відгуків ще немає. Будьте першим!</p>
  }

  return (
    <ul className={styles.list}>
      {reviews.map((review) => (
        <li key={review.id} className={styles.review}>
          <div className={styles.header}>
            <strong>{review.author}</strong>
            <Rating value={review.rating} />
            <span className={styles.date}>{formatDate(review.date)}</span>
          </div>
          <p>{review.text}</p>
        </li>
      ))}
    </ul>
  )
}
