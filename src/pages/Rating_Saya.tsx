import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, WheelEvent } from 'react'
import { useNavigate } from 'react-router'

import Footer from '../components/organisms/Footer'
import NavBar from '../components/organisms/NavBar'
import { availableMovies, resolveMovieImage } from '../data/movieCatalog'
import { movieApi } from '../services/api/movieApi'
import { useAuthStore } from '../stores/authStore'
import type { MovieApiRecord, ViewMovie } from '../types/movie'
import '../style.css'

const initialForm = {
  moviePath: '',
  rating: '2.5',
}

const toViewMovie = (movie: MovieApiRecord): ViewMovie => ({
  id: movie.id,
  title: movie.title,
  category: movie.category,
  src: resolveMovieImage(movie.image),
  alt: movie.title,
  rating: movie.rating,
})

const getErrorMessage = (error: unknown, fallbackMessage: string): string => {
  if (error instanceof Error) {
    return error.message
  }

  return fallbackMessage
}

const RatingSaya = () => {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const [movies, setMovies] = useState<ViewMovie[]>([])
  const [form, setForm] = useState(initialForm)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    document.body.classList.add('home-page')

    return () => {
      document.body.classList.remove('home-page')
    }
  }, [])

  useEffect(() => {
    const fetchRatedMovies = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const apiMovies = await movieApi.getMovies()
        setMovies(apiMovies.filter((movie) => movie.category === 'rating').map(toViewMovie))
      } catch (apiError) {
        setError(getErrorMessage(apiError, 'Gagal mengambil rating saya.'))
      } finally {
        setIsLoading(false)
      }
    }

    void fetchRatedMovies()
  }, [])

  const selectedMovie = useMemo(
    () => availableMovies.find((movie) => movie.path === form.moviePath),
    [form.moviePath],
  )

  const handleChange = (event: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
    setSuccessMessage(null)
  }

  const resetForm = () => {
    setForm(initialForm)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!selectedMovie) {
      setError('Pilih film terlebih dahulu.')
      return
    }

    const ratingValue = Number(form.rating)

    setIsLoading(true)
    setError(null)
    setSuccessMessage(null)

    try {
      const existingMovie = movies.find((movie) => movie.title === selectedMovie.title)
      const payload = {
        title: selectedMovie.title,
        image: selectedMovie.assetName,
        category: 'rating',
        rating: ratingValue,
      }

      if (existingMovie) {
        const updatedMovie = await movieApi.updateMovie(existingMovie.id, payload)
        setMovies((currentMovies) =>
          currentMovies.map((movie) => (movie.id === existingMovie.id ? toViewMovie(updatedMovie) : movie)),
        )
        setSuccessMessage('Rating berhasil diperbarui.')
      } else {
        const createdMovie = await movieApi.addMovie(payload)
        setMovies((currentMovies) => [toViewMovie(createdMovie), ...currentMovies])
        setSuccessMessage('Rating berhasil disimpan.')
      }

      resetForm()
    } catch (apiError) {
      setError(getErrorMessage(apiError, 'Gagal menyimpan rating film.'))
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    setIsLoading(true)
    setError(null)
    setSuccessMessage(null)

    try {
      await movieApi.deleteMovie(id)
      setMovies((currentMovies) => currentMovies.filter((movie) => movie.id !== id))
      setSuccessMessage('Rating berhasil dihapus.')
    } catch (apiError) {
      setError(getErrorMessage(apiError, 'Gagal menghapus rating film.'))
    } finally {
      setIsLoading(false)
    }
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!listRef.current) {
      return
    }

    event.preventDefault()
    listRef.current.scrollLeft += event.deltaY
  }

  const scrollMovies = (direction: number) => {
    if (!listRef.current) {
      return
    }

    listRef.current.scrollBy({
      left: direction * 320,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <NavBar />
      <main className="daftar-saya-page">
        <h1 className="daftar-saya-title">Rating Saya</h1>

        <section className="movies">
          <div id="movies-container">
            <h2 className="section-title">Rating Saya</h2>
            <form className="movie-form rating-form" onSubmit={handleSubmit}>
              <select
                className="movie-input"
                name="moviePath"
                value={form.moviePath}
                onChange={handleChange}
              >
                <option value="">Pilih film</option>
                {availableMovies.map((movie) => (
                  <option key={movie.path} value={movie.path}>
                    {movie.title}
                  </option>
                ))}
              </select>

              {selectedMovie && (
                <div className="rating-preview-card">
                  <img
                    className="rating-preview-poster"
                    src={selectedMovie.src}
                    alt={selectedMovie.alt}
                  />
                  <div className="rating-slider-group">
                    <label className="rating-label" htmlFor="rating">
                      Rating: <span>{Number(form.rating).toFixed(1)}</span> / 5
                    </label>
                    <input
                      id="rating"
                      className="rating-slider"
                      type="range"
                      name="rating"
                      min="0"
                      max="5"
                      step="0.5"
                      value={form.rating}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}

              <button className="movie-action" type="submit" disabled={isLoading}>
                Simpan
              </button>
            </form>

            {error && <p className="movie-message">{error}</p>}
            {successMessage && <p className="movie-message">{successMessage}</p>}
            {isLoading && <p className="movie-message">Memuat data rating...</p>}

            <div className="daftar-carousel">
              <button
                className="daftar-carousel-button daftar-carousel-button-left"
                type="button"
                aria-label="Geser daftar rating ke kiri"
                onClick={() => scrollMovies(-1)}
              >
                &lt;
              </button>
              <div className="list daftar-movie-list" ref={listRef} onWheel={handleWheel}>
                {movies.map((movie) => (
                  <article className="daftar-movie-card" key={movie.id}>
                    <img className="daftar-movie-poster" src={movie.src} alt={movie.alt} />
                    <div className="rating-card-content">
                      <h3 className="rating-card-title">{movie.title}</h3>
                      <p className="rating-card-value">{(movie.rating ?? 0).toFixed(1)} / 5</p>
                    </div>
                    <div className="movie-card-actions">
                      <button
                        className="movie-action movie-action-danger"
                        type="button"
                        disabled={isLoading}
                        onClick={() => handleDelete(movie.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <button
                className="daftar-carousel-button daftar-carousel-button-right"
                type="button"
                aria-label="Geser daftar rating ke kanan"
                onClick={() => scrollMovies(1)}
              >
                &gt;
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default RatingSaya
