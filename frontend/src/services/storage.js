const TICKETS_KEY = 'cinema:tickets'
const REVIEWS_KEY = 'cinema:reviews'

function read(key) {
  try {
    const raw = localStorage.getItem(key)
    const value = raw ? JSON.parse(raw) : []
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    throw new Error('Не вдалося зберегти дані. Перевірте, чи не вимкнене сховище браузера.')
  }
}

export function getSessionTickets(movieId, sessionId, date) {
  return read(TICKETS_KEY).filter(
    (ticket) =>
      ticket.movieId === movieId && ticket.sessionId === sessionId && ticket.date === date,
  )
}

export function addTicket(ticket) {
  write(TICKETS_KEY, [ticket, ...read(TICKETS_KEY)])
}

export function getUserReviews(movieId) {
  return read(REVIEWS_KEY).filter((review) => review.movieId === movieId)
}

export function addReview(review) {
  write(REVIEWS_KEY, [review, ...read(REVIEWS_KEY)])
}
