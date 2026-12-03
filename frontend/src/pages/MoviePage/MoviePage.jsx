import { useCallback } from 'react'
import { useParams } from 'react-router'
import { MovieReviews } from '@/components/movies/MovieReviews/MovieReviews'
import { SessionPicker } from '@/components/movies/SessionPicker/SessionPicker'
import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Gallery } from '@/components/ui/Gallery/Gallery'
import { ShareButtons } from '@/components/ui/ShareButtons/ShareButtons'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { CINEMA } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getMovie } from '@/services/api'
import { formatDate, formatDuration, formatGenres } from '@/utils/format'
import styles from './MoviePage.module.scss'

export function MoviePage() {
  const { movieId } = useParams()
  const loadMovie = useCallback(() => getMovie(movieId), [movieId])
  const { data: movie, error, isLoading, retry } = useAsync(loadMovie)

  if (isLoading) return <Spinner />
  if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? null : retry} />

  const details = [
    ['Жанр', formatGenres(movie.genres)],
    ['Тривалість', movie.duration && formatDuration(movie.duration)],
    ['Рейтинг', `★ ${movie.rating}`],
    ['Премʼєра', movie.releaseDate && formatDate(movie.releaseDate)],
    ['Режисер', movie.director],
    ['У ролях', movie.cast.join(', ')],
  ].filter(([, value]) => value)

  return (
    <>
      <div className={styles.movie}>
        <img
          className={styles.poster}
          src={movie.poster}
          alt={movie.title}
          width={500}
          height={750}
        />
        <div className={styles.info}>
          <h1>{movie.title}</h1>
          <dl className={styles.details}>
            {details.map(([label, value]) => (
              <div key={label} className={styles.detail}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {movie.description && <p className={styles.description}>{movie.description}</p>}
          <ShareButtons text={`${movie.title} — ${CINEMA.name}`} />
        </div>
      </div>

      <section className={styles.section}>
        <h2>Розклад сеансів</h2>
        <SessionPicker movieId={movie.id} />
      </section>

      {movie.frames.length > 0 && (
        <section className={styles.section}>
          <h2>Кадри</h2>
          <Gallery images={movie.frames} />
        </section>
      )}

      <MovieReviews key={movie.id} movieId={movie.id} />
    </>
  )
}
