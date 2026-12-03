import { useCallback, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { BookingForm } from '@/components/movies/BookingForm/BookingForm'
import { SeatMap } from '@/components/movies/SeatMap/SeatMap'
import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { BOOKING_DAYS } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getHalls, getMovie, getSession } from '@/services/api'
import { addTicket, getSessionTickets } from '@/services/storage'
import { getUpcomingDays, isPastSession } from '@/utils/dates'
import { formatDate, formatPrice } from '@/utils/format'
import { getOccupiedSeats, getSeatKey } from '@/utils/seats'
import styles from './BookingPage.module.scss'

function compareSeats(a, b) {
  return a.row - b.row || a.seat - b.seat
}

function Booking({ movie, session, hall, date }) {
  const [selectedSeats, setSelectedSeats] = useState([])
  const [ticket, setTicket] = useState(null)
  const [occupied] = useState(() => getOccupiedSeats(getSessionTickets(movie.id, session.id, date)))

  const selectedKeys = new Set(selectedSeats.map(({ row, seat }) => getSeatKey(row, seat)))
  const total = selectedSeats.length * hall.price

  const handleToggle = (row, seat) => {
    setSelectedSeats((current) =>
      current.some((item) => item.row === row && item.seat === seat)
        ? current.filter((item) => item.row !== row || item.seat !== seat)
        : [...current, { row, seat }],
    )
  }

  const handleSubmit = (customer) => {
    const newTicket = {
      id: crypto.randomUUID(),
      movieId: movie.id,
      movieTitle: movie.title,
      sessionId: session.id,
      hallName: hall.name,
      date,
      time: session.time,
      seats: selectedSeats.toSorted(compareSeats),
      total,
      customer,
      createdAt: new Date().toISOString(),
    }
    addTicket(newTicket)
    setTicket(newTicket)
  }

  if (ticket) {
    return (
      <div className={styles.success}>
        <h2>Дякуємо! Квиток оплачено</h2>
        <p>
          {ticket.movieTitle}, {formatDate(ticket.date)} о {ticket.time}, {ticket.hallName}
        </p>
        <p>Місця: {ticket.seats.map(({ row, seat }) => `ряд ${row}, місце ${seat}`).join('; ')}</p>
        <p>Підтвердження надіслано на {ticket.customer.email}</p>
        <Link to="/movies" className={styles.back}>
          До афіші
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1>{movie.title}</h1>
      <p className={styles.meta}>
        {formatDate(date)} · {session.time} · {hall.name} · {formatPrice(hall.price)} за місце
      </p>

      <div className={styles.booking}>
        <SeatMap hall={hall} occupied={occupied} selected={selectedKeys} onToggle={handleToggle} />
        <BookingForm seatsCount={selectedSeats.length} total={total} onSubmit={handleSubmit} />
      </div>
    </>
  )
}

export function BookingPage() {
  const { movieId, sessionId } = useParams()
  const [searchParams] = useSearchParams()
  const date = searchParams.get('date') ?? ''

  const loadData = useCallback(
    () => Promise.all([getMovie(movieId), getSession(movieId, sessionId), getHalls()]),
    [movieId, sessionId],
  )
  const { data, error, isLoading, retry } = useAsync(loadData)

  if (isLoading) return <Spinner />
  if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? null : retry} />

  const [movie, session, halls] = data
  const hall = halls.find((item) => item.id === session.hallId)
  const isAvailable =
    hall &&
    getUpcomingDays(BOOKING_DAYS).includes(date) &&
    !isPastSession(date, session.time)

  if (!isAvailable) {
    return <ErrorMessage error={new Error('Цей сеанс недоступний для бронювання')} />
  }

  return (
    <Booking
      key={`${movie.id}-${session.id}-${date}`}
      movie={movie}
      session={session}
      hall={hall}
      date={date}
    />
  )
}
