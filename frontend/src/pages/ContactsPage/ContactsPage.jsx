import { CINEMA } from '@/constants/cinema'
import styles from './ContactsPage.module.scss'

function getMapUrl({ lat, lon }) {
  const bbox = [lon - 0.01, lat - 0.005, lon + 0.01, lat + 0.005].join(',')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
}

export function ContactsPage() {
  return (
    <>
      <h1>Контакти</h1>
      <div className={styles.contacts}>
        <dl className={styles.info}>
          <dt>Адреса</dt>
          <dd>{CINEMA.address}</dd>
          <dt>Телефон</dt>
          <dd>
            <a href={`tel:${CINEMA.phone.replaceAll(' ', '')}`}>{CINEMA.phone}</a>
          </dd>
          <dt>Пошта</dt>
          <dd>
            <a href={`mailto:${CINEMA.email}`}>{CINEMA.email}</a>
          </dd>
          <dt>Графік роботи</dt>
          <dd>{CINEMA.hours}</dd>
        </dl>

        <iframe
          className={styles.map}
          title={`Карта: ${CINEMA.name}`}
          src={getMapUrl(CINEMA.coordinates)}
          loading="lazy"
        />
      </div>
    </>
  )
}
