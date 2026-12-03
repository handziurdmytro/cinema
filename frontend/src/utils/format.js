import { GENRE_LABELS } from '@/constants/genres'

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const dayFormatter = new Intl.DateTimeFormat('uk-UA', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

export function formatPrice(value) {
  return priceFormatter.format(value)
}

export function formatDate(value) {
  return dateFormatter.format(new Date(value))
}

export function formatDay(value) {
  return dayFormatter.format(new Date(value))
}

export function formatGenres(genreIds) {
  return genreIds
    .map((id) => GENRE_LABELS[id])
    .filter(Boolean)
    .join(', ')
}

export function formatDuration(minutes) {
  return `${Math.floor(minutes / 60)} год ${minutes % 60} хв`
}
