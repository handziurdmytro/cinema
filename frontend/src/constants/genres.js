export const GENRES = [
  { id: 28, label: 'Бойовик' },
  { id: 12, label: 'Пригоди' },
  { id: 16, label: 'Мультфільм' },
  { id: 35, label: 'Комедія' },
  { id: 80, label: 'Кримінал' },
  { id: 99, label: 'Документальний' },
  { id: 18, label: 'Драма' },
  { id: 10751, label: 'Сімейний' },
  { id: 14, label: 'Фентезі' },
  { id: 36, label: 'Історичний' },
  { id: 27, label: 'Жахи' },
  { id: 10402, label: 'Музика' },
  { id: 9648, label: 'Детектив' },
  { id: 10749, label: 'Мелодрама' },
  { id: 878, label: 'Фантастика' },
  { id: 53, label: 'Трилер' },
  { id: 10752, label: 'Військовий' },
  { id: 37, label: 'Вестерн' },
]

export const GENRE_LABELS = Object.fromEntries(GENRES.map((genre) => [genre.id, genre.label]))
