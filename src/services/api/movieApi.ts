import { hasApiBaseUrl, httpClient } from './httpClient'

import type { MovieApiRecord } from '../../types/movie'

type PartialMovieApiRecord = Partial<MovieApiRecord> & {
  alt?: string
  src?: string
}

const assertApiBaseUrl = (): void => {
  if (!hasApiBaseUrl) {
    throw new Error('VITE_MOCKAPI_BASE_URL belum diatur.')
  }
}

const normalizeMovie = (movie: PartialMovieApiRecord): MovieApiRecord => ({
  id: movie.id ?? '',
  title: movie.title || movie.alt || 'Untitled Movie',
  image: movie.image || movie.src || '',
  category: movie.category || 'movies',
  rating: typeof movie.rating === 'number' ? movie.rating : undefined,
})

export const movieApi = {
  async getMovies(): Promise<MovieApiRecord[]> {
    assertApiBaseUrl()
    const response = await httpClient.get<PartialMovieApiRecord[]>('/movies')
    return response.data.map(normalizeMovie)
  },

  async addMovie(movie: PartialMovieApiRecord): Promise<MovieApiRecord> {
    assertApiBaseUrl()
    const response = await httpClient.post<PartialMovieApiRecord>('/movies', normalizeMovie(movie))
    return normalizeMovie(response.data)
  },

  async updateMovie(id: string, movie: PartialMovieApiRecord): Promise<MovieApiRecord> {
    assertApiBaseUrl()
    const response = await httpClient.put<PartialMovieApiRecord>(`/movies/${id}`, normalizeMovie(movie))
    return normalizeMovie(response.data)
  },

  async deleteMovie(id: string): Promise<string> {
    assertApiBaseUrl()
    await httpClient.delete(`/movies/${id}`)
    return id
  },
}
