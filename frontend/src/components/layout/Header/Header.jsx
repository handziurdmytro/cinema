import { Link } from 'react-router'
import { MainMenu } from '@/components/layout/MainMenu/MainMenu'
import { UserMenu } from '@/components/layout/UserMenu/UserMenu'
import { Slider } from '@/components/ui/Slider/Slider'
import { CINEMA } from '@/constants/cinema'
import { useAsync } from '@/hooks/useAsync'
import { getMovies } from '@/services/api'
import { formatGenres } from '@/utils/format'
import styles from './Header.module.scss'

const SLIDES_COUNT = 5

function getSlides(movies) {
  return movies
    .filter((movie) => movie.backdrop)
    .slice(0, SLIDES_COUNT)
    .map((movie) => ({
      id: movie.id,
      image: movie.backdrop,
      title: movie.title,
      subtitle: formatGenres(movie.genres),
    }))
}

export function Header() {
  const { data: movies } = useAsync(getMovies)

  return (
    <header className={styles.header}>
      <Slider slides={movies ? getSlides(movies) : []} />
      <div className={styles.bar}>
        <Link to="/" className={styles.logo}>
          {CINEMA.name}
        </Link>
        <MainMenu />
        <UserMenu />
      </div>
    </header>
  )
}
