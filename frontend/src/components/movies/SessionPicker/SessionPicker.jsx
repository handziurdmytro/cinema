import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { BOOKING_DAYS } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getHalls, getMovieSessions } from '@/services/api'
import { getUpcomingDays, isPastSession } from '@/utils/dates'
import { formatDay, formatPrice } from '@/utils/format'
import styles from './SessionPicker.module.scss'

export function SessionPicker({ movieId }) {
  const [days] = useState(() => getUpcomingDays(BOOKING_DAYS))
  const [selectedDay, setSelectedDay] = useState(days[0])
  const loadData = useCallback(
    () => Promise.all([getMovieSessions(movieId), getHalls()]),
    [movieId],
  )
  const { data, error, isLoading, retry } = useAsync(loadData)

  if (isLoading) return <Spinner />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const [sessions, halls] = data
  const hallsById = new Map(halls.map((hall) => [hall.id, hall]))

  return (
    <div>
      <div className={styles.days} role="tablist">
        {days.map((day) => (
          <button
            key={day}
            type="button"
            role="tab"
            aria-selected={day === selectedDay}
            className={day === selectedDay ? `${styles.day} ${styles.activeDay}` : styles.day}
            onClick={() => setSelectedDay(day)}
          >
            {formatDay(day)}
          </button>
        ))}
      </div>

      <ul className={styles.sessions}>
        {sessions.map((session) => {
          const hall = hallsById.get(session.hallId)
          const isPast = isPastSession(selectedDay, session.time)
          const content = (
            <>
              <span className={styles.time}>{session.time}</span>
              <span className={styles.hall}>{hall.name}</span>
              <span className={styles.price}>{formatPrice(hall.price)}</span>
            </>
          )

          return (
            <li key={session.id}>
              {isPast ? (
                <span className={`${styles.session} ${styles.past}`}>{content}</span>
              ) : (
                <Link
                  to={`/movies/${movieId}/sessions/${session.id}?date=${selectedDay}`}
                  className={styles.session}
                >
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
