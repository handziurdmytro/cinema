import { Link } from 'react-router'
import { MovieGrid } from '@/components/movies/MovieGrid/MovieGrid'
import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { CINEMA } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getMovies } from '@/services/api'
import styles from './HomePage.module.scss'

export function HomePage() {
  const { data: movies, error, isLoading, retry } = useAsync(getMovies)

  return (
    <>
      <h1>{CINEMA.name}</h1>
      <p className={styles.intro}>
        Чотири зали, лазерна проєкція IMAX і найсвіжіші премʼєри щодня. Обирайте фільм, місце в залі
        та купуйте квиток онлайн за хвилину.
      </p>

      {isLoading && <Spinner />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {movies && (
        <section>
          <div className={styles.sectionHeader}>
            <h2>Популярне зараз</h2>
            <Link to="/movies" className={styles.more}>
              Уся афіша →
            </Link>
          </div>
          <MovieGrid movies={movies.slice(0, 5)} />
        </section>
      )}
    </>
  )
}
