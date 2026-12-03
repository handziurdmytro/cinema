import { GENRES } from './genres'

const CINEMA_MENU = [
  { label: 'Про нас', to: '/about' },
  { label: 'Контакти', to: '/contacts' },
]

export const MAIN_MENU = [
  { label: 'Головна', to: '/' },
  { label: 'Кінотеатр', to: '/about', children: CINEMA_MENU },
  { label: 'Афіша', to: '/movies' },
]

export const SIDEBAR_MENU = [
  {
    label: 'Афіша',
    to: '/movies',
    children: [
      {
        label: 'Жанри',
        children: GENRES.map((genre) => ({
          label: genre.label,
          to: `/movies?genre=${genre.id}`,
        })),
      },
    ],
  },
  { label: 'Кінотеатр', to: '/about', children: CINEMA_MENU },
]
