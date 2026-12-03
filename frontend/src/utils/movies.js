export const SORT_OPTIONS = [
  { id: 'rating', label: 'За рейтингом' },
  { id: 'title', label: 'За назвою' },
  { id: 'release', label: 'За датою виходу' },
]

const comparators = {
  rating: (a, b) => b.rating - a.rating,
  title: (a, b) => a.title.localeCompare(b.title, 'uk'),
  release: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
}

export function filterMovies(movies, { query, genre }) {
  const normalizedQuery = query.trim().toLowerCase()

  return movies.filter(
    (movie) =>
      (!normalizedQuery || movie.title.toLowerCase().includes(normalizedQuery)) &&
      (!genre || movie.genres.includes(Number(genre))),
  )
}

export function sortMovies(movies, sort) {
  const comparator = comparators[sort] ?? comparators.rating
  return movies.toSorted(comparator)
}

export function paginate(items, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const start = (currentPage - 1) * pageSize

  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
  }
}
