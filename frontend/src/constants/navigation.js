import { GENRES } from './genres'

export const MAIN_MENU = [
  { label: 'Головна', to: '/' },
  {
    label: 'Кінотеатр',
    to: '/about',
    children: [
      { label: 'Про нас', to: '/about' },
      { label: 'Зали та галерея', to: '/halls' },
    ],
  },
  { label: 'Афіша', to: '/movies' },
  { label: 'Контакти', to: '/contacts' },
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
  {
    label: 'Кінотеатр',
    to: '/about',
    children: [
      { label: 'Про нас', to: '/about' },
      { label: 'Зали та галерея', to: '/halls' },
      { label: 'Контакти', to: '/contacts' },
    ],
  },
]
