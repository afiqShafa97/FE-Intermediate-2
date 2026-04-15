import MovieList from '/src/components/atoms/MovieList';
import { useMovieStore } from '/src/stores/movieStore';

function Movie() {
    const movies = useMovieStore((state) => state.movies);
    const topMovies = useMovieStore((state) => state.topMovies);
    const trendingMovies = useMovieStore((state) => state.trendingMovies);

    return (
        <div>
            <MovieList 
                movies={movies} 
                topMovies={topMovies} 
                trendingMovies={trendingMovies} 
            />
        </div>
    );
}

export default Movie;
