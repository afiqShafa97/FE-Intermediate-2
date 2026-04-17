import { hasApiBaseUrl, httpClient } from './httpClient';

const assertApiBaseUrl = () => {
  if (!hasApiBaseUrl) {
    throw new Error('VITE_MOCKAPI_BASE_URL belum diatur.');
  }
};

const normalizeMovie = (movie) => ({
  id: movie.id,
  title: movie.title || movie.alt || 'Untitled Movie',
  image: movie.image || movie.src || '',
  category: movie.category || 'movies',
});

export const movieApi = {
  async getMovies() {
    assertApiBaseUrl();
    const response = await httpClient.get('/movies');
    return response.data.map(normalizeMovie);
  },

  async addMovie(movie) {
    assertApiBaseUrl();
    const response = await httpClient.post('/movies', normalizeMovie(movie));
    return normalizeMovie(response.data);
  },

  async updateMovie(id, movie) {
    assertApiBaseUrl();
    const response = await httpClient.put(`/movies/${id}`, normalizeMovie(movie));
    return normalizeMovie(response.data);
  },

  async deleteMovie(id) {
    assertApiBaseUrl();
    await httpClient.delete(`/movies/${id}`);
    return id;
  },
};
