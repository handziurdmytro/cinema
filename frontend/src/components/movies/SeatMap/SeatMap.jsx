import { getSeatKey } from '@/utils/seats'
import styles from './SeatMap.module.scss'

function getSeatClass(isOccupied, isSelected) {
  if (isOccupied) return `${styles.seat} ${styles.occupied}`
  if (isSelected) return `${styles.seat} ${styles.selected}`
  return styles.seat
}

export function SeatMap({ hall, occupied, selected, onToggle }) {
  const rows = Array.from({ length: hall.rows }, (_, index) => index + 1)
  const seats = Array.from({ length: hall.seatsPerRow }, (_, index) => index + 1)

  return (
    <div className={styles.wrapper}>
      <div className={styles.screen}>Екран</div>

      <div className={styles.rows}>
        {rows.map((row) => (
          <div key={row} className={styles.row}>
            <span className={styles.rowLabel}>{row}</span>
            {seats.map((seat) => {
              const key = getSeatKey(row, seat)
              const isOccupied = occupied.has(key)

              return (
                <button
                  key={key}
                  type="button"
                  className={getSeatClass(isOccupied, selected.has(key))}
                  disabled={isOccupied}
                  aria-pressed={selected.has(key)}
                  aria-label={`Ряд ${row}, місце ${seat}`}
                  onClick={() => onToggle(row, seat)}
                >
                  {seat}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <span>
          <i className={styles.seat} /> Вільне
        </span>
        <span>
          <i className={`${styles.seat} ${styles.selected}`} /> Обране
        </span>
        <span>
          <i className={`${styles.seat} ${styles.occupied}`} /> Зайняте
        </span>
      </div>
    </div>
  )
}
