import { useState } from 'react'
import { ReviewForm } from '@/components/movies/ReviewForm/ReviewForm'
import { ReviewList } from '@/components/movies/ReviewList/ReviewList'
import { addReview, getUserReviews } from '@/services/storage'
import styles from './MovieReviews.module.scss'

export function MovieReviews({ movieId }) {
  const [reviews, setReviews] = useState(() => getUserReviews(movieId))

  const handleSubmit = (values) => {
    const review = {
      ...values,
      id: crypto.randomUUID(),
      movieId,
      date: new Date().toISOString(),
    }
    addReview(review)
    setReviews((current) => [review, ...current])
  }

  return (
    <section className={styles.reviews}>
      <h2>Відгуки</h2>
      <ReviewForm onSubmit={handleSubmit} />
      <ReviewList reviews={reviews} />
    </section>
  )
}
