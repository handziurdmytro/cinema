import { MovieCard } from '@/components/movies/MovieCard/MovieCard'
import styles from './MovieGrid.module.scss'

export function MovieGrid({ movies }) {
  if (movies.length === 0) {
    return <p className={styles.empty}>Фільмів не знайдено</p>
  }

  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
