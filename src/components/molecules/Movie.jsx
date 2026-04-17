import { useEffect } from 'react';
import MovieList from '/src/components/atoms/MovieList';
import { useMovieStore } from '/src/stores/movieStore';

function Movie() {
    const movies = useMovieStore((state) => state.movies);
    const topMovies = useMovieStore((state) => state.topMovies);
    const trendingMovies = useMovieStore((state) => state.trendingMovies);
    const isLoading = useMovieStore((state) => state.isLoading);
    const error = useMovieStore((state) => state.error);
    const fetchMovies = useMovieStore((state) => state.fetchMovies);
    const addMovie = useMovieStore((state) => state.addMovie);
    const updateMovie = useMovieStore((state) => state.updateMovie);
    const deleteMovie = useMovieStore((state) => state.deleteMovie);

    useEffect(() => {
        fetchMovies();
    }, [fetchMovies]);

    return (
        <div>
            <MovieList 
                movies={movies} 
                topMovies={topMovies} 
                trendingMovies={trendingMovies} 
                isLoading={isLoading}
                error={error}
                onAddMovie={addMovie}
                onUpdateMovie={updateMovie}
                onDeleteMovie={deleteMovie}
            />
        </div>
    );
}

export default Movie;
