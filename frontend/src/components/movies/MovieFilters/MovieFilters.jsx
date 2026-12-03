import { GENRES } from '@/constants/genres'
import { SORT_OPTIONS } from '@/utils/movies'
import styles from './MovieFilters.module.scss'

export function MovieFilters({ values, onChange, onReset }) {
  const handleChange = (event) => onChange(event.target.name, event.target.value)

  return (
    <div className={styles.filters}>
      <label className={styles.search}>
        <span className="visually-hidden">Пошук фільму</span>
        <input
          className={styles.field}
          type="search"
          name="query"
          placeholder="Пошук за назвою…"
          value={values.query}
          onChange={handleChange}
        />
      </label>

      <label>
        <span className="visually-hidden">Жанр</span>
        <select className={styles.field} name="genre" value={values.genre} onChange={handleChange}>
          <option value="">Усі жанри</option>
          {GENRES.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span className="visually-hidden">Сортування</span>
        <select className={styles.field} name="sort" value={values.sort} onChange={handleChange}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className={styles.reset} onClick={onReset}>
        Скинути
      </button>
    </div>
  )
}
