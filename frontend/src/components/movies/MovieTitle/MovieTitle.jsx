import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync'
import { getMovie } from '@/services/api'

export function MovieTitle({ id }) {
  const loadMovie = useCallback(() => getMovie(id), [id])
  const { data: movie, error } = useAsync(loadMovie)

  if (error) return 'Фільм'
  return movie ? movie.title : '…'
}
