import { create } from 'zustand';
import { movieApi } from '../services/api/movieApi';

import allOfUs from '/src/assets/allofus.png';
import blueLock from '/src/assets/bluelock.png';
import dilanVideo from '/src/assets/dilan.mp4';
import dontLook from '/src/assets/dontlook.png';
import interstellarVideo from '/src/assets/interstellar.mp4';
import otto from '/src/assets/otto.png';
import squidVideo from '/src/assets/squid.mp4';
import top1 from '/src/assets/top1.png';
import top2 from '/src/assets/top2.png';
import top3 from '/src/assets/top3.png';
import top4 from '/src/assets/top4.png';
import top5 from '/src/assets/top5.png';
import trend1 from '/src/assets/trend1.png';
import trend2 from '/src/assets/trend2.png';
import trend3 from '/src/assets/trend3.png';
import trend4 from '/src/assets/trend4.png';
import trend5 from '/src/assets/trend5.png';

const localMovies = [
  { src: dontLook, alt: "Don't Look Up" },
  { src: allOfUs, alt: 'All of Us Are Dead' },
  { src: blueLock, alt: 'Blue Lock' },
  { src: otto, alt: 'A Man Called Otto' },
];

const toViewMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  category: movie.category,
  src: movie.image || movie.src,
  alt: movie.title || movie.alt,
});

export const useMovieStore = create((set) => ({
  heroMovies: [
    {
      title: 'Squid Game',
      description:
        'Ratusan pemain yang kekurangan uang menerima undangan aneh untuk bersaing dalam permainan anak-anak. Di dalam, hadiah yang menggoda menunggu dengan taruhan tinggi yang mematikan: game bertahan hidup yang memiliki hadiah 45,6 miliar won yang dipertaruhkan.',
      ageRating: '18+',
      video: squidVideo,
    },
    {
      title: 'Interstellar',
      description:
        'Sekelompok penjelajah melakukan perjalanan menembus wormhole di luar angkasa demi mencari rumah baru bagi umat manusia, saat waktu, cinta, dan pengorbanan diuji di sepanjang misi mereka.',
      ageRating: '13+',
      video: interstellarVideo,
    },
    {
      title: 'Dilan 1990',
      description:
        'Milea, siswi pindahan dari Jakarta, bertemu Dilan yang unik, percaya diri, dan penuh kejutan. Kedekatan mereka tumbuh menjadi kisah cinta remaja yang manis sekaligus rumit.',
      ageRating: '13+',
      video: dilanVideo,
    },
  ],
  movies: localMovies,
  topMovies: [
    { src: top1, alt: 'Avatar 1' },
    { src: top2, alt: 'Avatar 2' },
    { src: top3, alt: 'Avatar 3' },
    { src: top4, alt: 'Avatar 4' },
    { src: top5, alt: 'Avatar 5' },
  ],
  trendingMovies: [
    { src: trend1, alt: 'Trending 1' },
    { src: trend2, alt: 'Trending 2' },
    { src: trend3, alt: 'Trending 3' },
    { src: trend4, alt: 'Trending 4' },
    { src: trend5, alt: 'Trending 5' },
  ],
  activeMovieIndex: 0,
  isLoading: false,
  error: null,

  fetchMovies: async () => {
    set({ isLoading: true, error: null });

    try {
      const movies = await movieApi.getMovies();
      set({
        movies: movies.length > 0 ? movies.map(toViewMovie) : localMovies,
        isLoading: false,
      });
    } catch (error) {
      set({
        movies: localMovies,
        isLoading: false,
        error: error.message || 'Gagal mengambil data film.',
      });
    }
  },

  addMovie: async (movie) => {
    set({ isLoading: true, error: null });

    try {
      const createdMovie = await movieApi.addMovie(movie);
      set((state) => ({
        movies: [toViewMovie(createdMovie), ...state.movies.filter((item) => item.id)],
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Gagal menambah film.',
      });
      return { success: false };
    }
  },

  updateMovie: async (id, movie) => {
    set({ isLoading: true, error: null });

    try {
      const updatedMovie = await movieApi.updateMovie(id, movie);
      set((state) => ({
        movies: state.movies.map((item) =>
          item.id === id ? toViewMovie(updatedMovie) : item,
        ),
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Gagal mengubah film.',
      });
      return { success: false };
    }
  },

  deleteMovie: async (id) => {
    set({ isLoading: true, error: null });

    try {
      await movieApi.deleteMovie(id);
      set((state) => ({
        movies: state.movies.filter((movie) => movie.id !== id),
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Gagal menghapus film.',
      });
      return { success: false };
    }
  },

  showPreviousMovie: () => {
    set((state) => ({
      activeMovieIndex:
        state.activeMovieIndex === 0
          ? state.heroMovies.length - 1
          : state.activeMovieIndex - 1,
    }));
  },

  showNextMovie: () => {
    set((state) => ({
      activeMovieIndex:
        state.activeMovieIndex === state.heroMovies.length - 1
          ? 0
          : state.activeMovieIndex + 1,
    }));
  },
}));
