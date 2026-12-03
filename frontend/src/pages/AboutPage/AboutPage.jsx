import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { CINEMA } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getHalls } from '@/services/api'
import { formatPrice } from '@/utils/format'
import styles from './AboutPage.module.scss'

export function AboutPage() {
  const { data: halls, error, isLoading, retry } = useAsync(getHalls)

  return (
    <>
      <h1>Про кінотеатр</h1>
      <div className={styles.text}>
        <p>
          {CINEMA.name} працює з 2012 року і за цей час став улюбленим місцем для кіноманів столиці.
          Ми показуємо світові премʼєри, українське кіно та авторські стрічки, проводимо фестивалі й
          спеціальні покази.
        </p>
        <p>
          Усі зали обладнані сучасною цифровою проєкцією та звуком, а в нашому кафе на першому
          поверсі можна випити кави до або після сеансу.
        </p>
        <p className={styles.note}>
          Дані про фільми надає TMDB. Цей продукт використовує TMDB API, але не схвалений і не
          сертифікований TMDB.
        </p>
      </div>

      {isLoading && <Spinner />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {halls && (
        <>
          <h2>Зали</h2>
          <ul className={styles.halls}>
            {halls.map((hall) => (
              <li key={hall.id} className={styles.hall}>
                <h3>{hall.name}</h3>
                <p className={styles.description}>{hall.description}</p>
                <p>
                  {hall.rows * hall.seatsPerRow} місць · від {formatPrice(hall.price)}
                </p>
                <ul className={styles.tags}>
                  {hall.features.map((feature) => (
                    <li key={feature} className={styles.tag}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
