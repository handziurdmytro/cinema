import { useDeferredValue, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { MovieFilters } from '@/components/movies/MovieFilters/MovieFilters'
import { MovieGrid } from '@/components/movies/MovieGrid/MovieGrid'
import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Pagination } from '@/components/ui/Pagination/Pagination'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { MOVIES_PER_PAGE } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getMovies } from '@/services/api'
import { filterMovies, paginate, sortMovies } from '@/utils/movies'
import styles from './MoviesPage.module.scss'

export function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const resultsRef = useRef(null)
  const { data: movies, error, isLoading, retry } = useAsync(getMovies)

  const query = searchParams.get('query') ?? ''
  const genre = searchParams.get('genre') ?? ''
  const sort = searchParams.get('sort') ?? 'rating'
  const page = Number(searchParams.get('page')) || 1
  const deferredQuery = useDeferredValue(query)

  const filteredMovies = useMemo(() => {
    if (!movies) return []
    return sortMovies(filterMovies(movies, { query: deferredQuery, genre }), sort)
  }, [movies, deferredQuery, genre, sort])

  const { items, currentPage, totalPages } = paginate(filteredMovies, page, MOVIES_PER_PAGE)

  const handleFilterChange = (name, value) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) {
          next.set(name, value)
        } else {
          next.delete(name)
        }
        next.delete('page')
        return next
      },
      { replace: true },
    )
  }

  const handlePageChange = (nextPage) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      next.set('page', nextPage)
      return next
    })
    resultsRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <h1 ref={resultsRef}>Афіша</h1>
      <MovieFilters
        values={{ query, genre, sort }}
        onChange={handleFilterChange}
        onReset={() => setSearchParams({})}
      />

      {isLoading && <Spinner />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {movies && (
        <>
          <p className={styles.count}>Знайдено фільмів: {filteredMovies.length}</p>
          <MovieGrid movies={items} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onChange={handlePageChange}
          />
        </>
      )}
    </>
  )
}
