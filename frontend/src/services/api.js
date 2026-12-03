export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const TMDB_URL = 'https://api.themoviedb.org/3'
const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p'
const NOW_PLAYING_PAGES = 3
const SESSION_GROUPS = 4
const FRAMES_COUNT = 9

const cache = new Map()

async function fetchJson(url) {
  let response
  try {
    response = await fetch(url)
  } catch {
    throw new ApiError('Не вдалося зʼєднатися із сервером. Перевірте підключення до інтернету.')
  }

  if (!response.ok) {
    throw new ApiError(`Помилка завантаження даних (код ${response.status})`, response.status)
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError('Сервер повернув некоректні дані')
  }
}

async function tmdbRequest(path, params = {}) {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY
  if (!apiKey) {
    throw new ApiError('Афішу не налаштовано: не вказано ключ TMDB')
  }

  const query = new URLSearchParams({ api_key: apiKey, language: 'uk-UA', ...params })
  return fetchJson(`${TMDB_URL}${path}?${query}`)
}

function cached(key, load) {
  if (!cache.has(key)) {
    const promise = load().catch((error) => {
      cache.delete(key)
      throw error
    })
    cache.set(key, promise)
  }
  return cache.get(key)
}

function toMovie(raw) {
  return {
    id: raw.id,
    title: raw.title,
    genres: raw.genre_ids ?? raw.genres.map((genre) => genre.id),
    releaseDate: raw.release_date,
    rating: Math.round(raw.vote_average * 10) / 10,
    description: raw.overview,
    poster: `${TMDB_IMAGE_URL}/w342${raw.poster_path}`,
    backdrop: raw.backdrop_path && `${TMDB_IMAGE_URL}/w1280${raw.backdrop_path}`,
  }
}

export function getMovies() {
  return cached('movies', async () => {
    const pages = await Promise.all(
      Array.from({ length: NOW_PLAYING_PAGES }, (_, index) =>
        tmdbRequest('/movie/now_playing', { region: 'UA', page: index + 1 }),
      ),
    )
    const movies = new Map()
    for (const raw of pages.flatMap((page) => page.results)) {
      if (raw.poster_path) movies.set(raw.id, toMovie(raw))
    }
    return [...movies.values()]
  })
}

export function getMovie(id) {
  return cached(`movie:${id}`, async () => {
    try {
      const raw = await tmdbRequest(`/movie/${Number(id)}`, {
        append_to_response: 'credits,images',
        include_image_language: 'null',
      })
      return {
        ...toMovie(raw),
        poster: `${TMDB_IMAGE_URL}/w500${raw.poster_path}`,
        duration: raw.runtime,
        director: raw.credits.crew.find((member) => member.job === 'Director')?.name,
        cast: raw.credits.cast.slice(0, 5).map((member) => member.name),
        frames: raw.images.backdrops.slice(0, FRAMES_COUNT).map((frame) => ({
          id: frame.file_path,
          src: `${TMDB_IMAGE_URL}/w780${frame.file_path}`,
          alt: `Кадр з фільму «${raw.title}»`,
        })),
      }
    } catch (error) {
      if (error.status === 404) throw new ApiError('Фільм не знайдено', 404)
      throw error
    }
  })
}

export function getHalls() {
  return cached('halls', () => fetchJson('/data/halls.json'))
}

export async function getMovieSessions(movieId) {
  const sessions = await cached('sessions', () => fetchJson('/data/sessions.json'))
  return sessions.filter((session) => (session.id + Number(movieId)) % SESSION_GROUPS === 0)
}

export async function getSession(movieId, sessionId) {
  const sessions = await getMovieSessions(movieId)
  const session = sessions.find((item) => item.id === Number(sessionId))
  if (!session) {
    throw new ApiError('Сеанс не знайдено', 404)
  }
  return session
}
