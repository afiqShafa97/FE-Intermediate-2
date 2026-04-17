import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import NavBar from '../components/organisms/NavBar';
import Footer from '../components/organisms/Footer';
import { movieApi } from '../services/api/movieApi';
import { useAuthStore } from '../stores/authStore';
import '../style.css';

const movieAssetModules = import.meta.glob('/src/assets/*.png', {
    eager: true,
    import: 'default',
});

const favoriteAssetNames = [
    'littlemermaid.png',
    'dutyafterschool.png',
    'bighero6.png',
    'allofusaredead.png',
    'missing.png',
    'suzume.png',
    'jurassicworld.png',
    'sonic2thehedgehog.png',
    'thetomorrowwar.png',
    'quantumania.png',
];

const initialForm = {
    moviePath: '',
};

const titleByAssetName = {
    'littlemermaid.png': 'The Little Mermaid',
    'dutyafterschool.png': 'Duty After School',
    'bighero6.png': 'Big Hero 6',
    'allofusaredead.png': 'All of Us Are Dead',
    'missing.png': 'Missing',
    'suzume.png': 'Suzume',
    'jurassicworld.png': 'Jurassic World',
    'sonic2thehedgehog.png': 'Sonic the Hedgehog 2',
    'thetomorrowwar.png': 'The Tomorrow War',
    'quantumania.png': 'Ant-Man and the Wasp: Quantumania',
};

const formatTitle = (path) => {
    const fileName = path.split('/').pop().replace('.png', '');

    return fileName
        .replace(/\d+/g, ' $&')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
        .trim();
};

const availableMovies = favoriteAssetNames
    .map((assetName) => `/src/assets/${assetName}`)
    .filter((path) => movieAssetModules[path])
    .map((path) => ({
        path,
        title: titleByAssetName[path.split('/').pop()] || formatTitle(path),
        src: movieAssetModules[path],
        alt: titleByAssetName[path.split('/').pop()] || formatTitle(path),
    }));

const toViewMovie = (movie) => ({
    id: movie.id,
    title: movie.title,
    category: movie.category,
    src: movie.image || movie.src,
    alt: movie.title || movie.alt,
});

const DaftarSaya = () => {
    const navigate = useNavigate();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const [movies, setMovies] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const listRef = useRef(null);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    useEffect(() => {
        document.body.classList.add('home-page');

        return () => {
            document.body.classList.remove('home-page');
        };
    }, []);

    useEffect(() => {
        const fetchFavoriteMovies = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const apiMovies = await movieApi.getMovies();
                setMovies(
                    apiMovies
                        .filter((movie) => movie.category === 'favorite')
                        .map(toViewMovie),
                );
            } catch (apiError) {
                setError(apiError.message || 'Gagal mengambil daftar saya.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchFavoriteMovies();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
    };

    const resetForm = () => {
        setForm(initialForm);
    };

    const getSelectedMovie = () => availableMovies.find((movie) => movie.path === form.moviePath);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const selectedMovie = getSelectedMovie();

        if (!selectedMovie) {
            setError('Pilih film terlebih dahulu.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const createdMovie = await movieApi.addMovie({
                title: selectedMovie.title,
                image: selectedMovie.path,
                category: 'favorite',
            });

            setMovies((currentMovies) => [
                toViewMovie(createdMovie),
                ...currentMovies,
            ]);

            resetForm();
        } catch (apiError) {
            setError(apiError.message || 'Gagal menambah film ke daftar saya.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdate = async (id) => {
        const selectedMovie = getSelectedMovie();

        if (!selectedMovie) {
            setError('Pilih film terlebih dahulu.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const updatedMovie = await movieApi.updateMovie(id, {
                title: selectedMovie.title,
                image: selectedMovie.path,
                category: 'favorite',
            });

            setMovies((currentMovies) =>
                currentMovies.map((movie) =>
                    movie.id === id ? toViewMovie(updatedMovie) : movie,
                ),
            );

            resetForm();
        } catch (apiError) {
            setError(apiError.message || 'Gagal mengganti film di daftar saya.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        setIsLoading(true);
        setError(null);

        try {
            await movieApi.deleteMovie(id);
            setMovies((currentMovies) => currentMovies.filter((movie) => movie.id !== id));
        } catch (apiError) {
            setError(apiError.message || 'Gagal menghapus film dari daftar saya.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleWheel = (event) => {
        if (!listRef.current) {
            return;
        }

        event.preventDefault();
        listRef.current.scrollLeft += event.deltaY;
    };

    const scrollMovies = (direction) => {
        if (!listRef.current) {
            return;
        }

        listRef.current.scrollBy({
            left: direction * 320,
            behavior: 'smooth',
        });
    };

    return (
        <>
            <NavBar />
            <main className="daftar-saya-page">
                <h1 className="daftar-saya-title">Daftar Saya</h1>

                <section className="movies">
                    <div id="movies-container">
                        <h2 className="section-title">Daftar Saya</h2>
                        <form className="movie-form" onSubmit={handleSubmit}>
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
                            <button className="movie-action" type="submit" disabled={isLoading}>
                                Tambah
                            </button>
                        </form>
                        {error && <p className="movie-message">{error}</p>}
                        {isLoading && <p className="movie-message">Memuat data film...</p>}

                        <div className="daftar-carousel">
                            <button
                                className="daftar-carousel-button daftar-carousel-button-left"
                                type="button"
                                aria-label="Geser daftar film ke kiri"
                                onClick={() => scrollMovies(-1)}
                            >
                                &lt;
                            </button>
                            <div
                                className="list daftar-movie-list"
                                ref={listRef}
                                onWheel={handleWheel}
                            >
                                {movies.map((movie) => (
                                    <article className="daftar-movie-card" key={movie.id}>
                                        <img
                                            className="daftar-movie-poster"
                                            src={movie.src}
                                            alt={movie.alt}
                                        />
                                        <div className="movie-card-actions">
                                            <button
                                                className="movie-action"
                                                type="button"
                                                disabled={isLoading}
                                                onClick={() => handleUpdate(movie.id)}
                                            >
                                                Ganti
                                            </button>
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
                                aria-label="Geser daftar film ke kanan"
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
    );
};

export default DaftarSaya;
