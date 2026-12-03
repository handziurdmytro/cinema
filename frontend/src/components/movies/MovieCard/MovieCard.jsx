import { Link } from 'react-router'
import { formatGenres } from '@/utils/format'
import styles from './MovieCard.module.scss'

export function MovieCard({ movie }) {
  return (
    <article className={styles.card}>
      <Link to={`/movies/${movie.id}`} className={styles.link}>
        <img
          className={styles.poster}
          src={movie.poster}
          alt={movie.title}
          width={342}
          height={513}
          loading="lazy"
        />
        <div className={styles.info}>
          <h3 className={styles.title}>{movie.title}</h3>
          <p className={styles.genres}>{formatGenres(movie.genres)}</p>
          <p className={styles.meta}>★ {movie.rating}</p>
        </div>
      </Link>
    </article>
  )
}
