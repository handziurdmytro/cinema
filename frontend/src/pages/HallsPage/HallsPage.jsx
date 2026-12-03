import { ErrorMessage } from '@/components/ui/ErrorMessage/ErrorMessage'
import { Gallery } from '@/components/ui/Gallery/Gallery'
import { Spinner } from '@/components/ui/Spinner/Spinner'
import { useAsync } from '@/hooks/useAsync'
import { getGallery, getHalls } from '@/services/api'
import { formatPrice } from '@/utils/format'
import styles from './HallsPage.module.scss'

const loadData = () => Promise.all([getHalls(), getGallery()])

export function HallsPage() {
  const { data, error, isLoading, retry } = useAsync(loadData)

  if (isLoading) return <Spinner />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  const [halls, gallery] = data

  return (
    <>
      <h1>Зали</h1>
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

      <h2>Галерея</h2>
      <Gallery images={gallery} />
    </>
  )
}
