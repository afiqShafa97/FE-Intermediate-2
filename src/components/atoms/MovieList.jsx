import { useState } from 'react';
import '/src/style.css';

const initialForm = {
    title: '',
    image: '',
    category: 'movies',
};

const MovieList = ({
    movies,
    topMovies,
    trendingMovies,
    isLoading,
    error,
    onAddMovie,
    onUpdateMovie,
    onDeleteMovie,
}) => {
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }));
    };

    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!form.title || !form.image) {
            return;
        }

        const result = editingId
            ? await onUpdateMovie(editingId, form)
            : await onAddMovie(form);

        if (result.success) {
            resetForm();
        }
    };

    const handleEdit = (movie) => {
        setEditingId(movie.id);
        setForm({
            title: movie.title || movie.alt,
            image: movie.src,
            category: movie.category || 'movies',
        });
    };

    return (
        <section className="movies">
            <div id="movies-container">
                <h2 className="section-title">Melanjutkan Tonton Film</h2>
                <form className="movie-form" onSubmit={handleSubmit}>
                    <input
                        className="movie-input"
                        name="title"
                        type="text"
                        placeholder="Judul film"
                        value={form.title}
                        onChange={handleChange}
                    />
                    <input
                        className="movie-input"
                        name="image"
                        type="url"
                        placeholder="URL poster"
                        value={form.image}
                        onChange={handleChange}
                    />
                    <button className="movie-action" type="submit" disabled={isLoading}>
                        {editingId ? 'Update' : 'Add'}
                    </button>
                    {editingId && (
                        <button
                            className="movie-action movie-action-secondary"
                            type="button"
                            onClick={resetForm}
                        >
                            Batal
                        </button>
                    )}
                </form>
                {error && <p className="movie-message">{error}</p>}
                {isLoading && <p className="movie-message">Memuat data film...</p>}
                <div className="list">
                    {movies.map((movie, index) => (
                        <article className="movie-card" key={movie.id || index}>
                            <img
                                className="melanjutkan"
                                src={movie.src}
                                alt={movie.alt}
                            />
                            <div className="movie-card-actions">
                                <button
                                    className="movie-action"
                                    type="button"
                                    disabled={!movie.id || isLoading}
                                    onClick={() => handleEdit(movie)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="movie-action movie-action-danger"
                                    type="button"
                                    disabled={!movie.id || isLoading}
                                    onClick={() => onDeleteMovie(movie.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <div id="movies-container">
                <h2 className="section-title">Top Rating Film dan Series Hari ini</h2>
                <div className="list">
                    {topMovies.map((topMovie, index) => (
                        <img
                            key={index}
                            className="top"
                            src={topMovie.src}
                            alt={topMovie.alt}
                        />
                    ))}
                </div>
            </div>

            <div id="movies-container">
                <h2 className="section-title">Trending Hari Ini</h2>
                <div className="list">
                    {trendingMovies.map((trend, index) => (
                        <img
                            key={index}
                            className="top"
                            src={trend.src}
                            alt={trend.alt}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MovieList;
