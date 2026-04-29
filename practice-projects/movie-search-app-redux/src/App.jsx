import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import Pagination from './components/Pagination';
import { fetchMovies, setCurrentPage } from './store/movieSlice';

const App = () => {
  const dispatch = useDispatch();
  const { query, movies, loading, error, currentPage, totalPages } = useSelector(state => state.movies);

  useEffect(() => {
    if (!query) {
      return;
    }
    const debounced = setTimeout(() => {
      dispatch(fetchMovies({ query, page: currentPage }));
    }, 300);

    return () => clearTimeout(debounced);
  }, [dispatch, query, currentPage]);

  const handlePageChange = pageNumber => {
    dispatch(setCurrentPage(pageNumber));
  };

  return (
    <div className="min-h-screen">
      <h1>Movie Search Application (Redux Architecture)</h1>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <SearchBar />
        <LanguageFilter />

        {loading && (
          <p className="text-center py-8 text-2xl font-semibold text-blue-400 animate-pulse">Loading...</p>
        )}

        {error && (
          <p className="text-center py-8 text-xl text-red-400 font-semibold">{error}</p>
        )}

        {!loading && !error && query && movies.length === 0 && (
          <p className="text-center py-8 text-lg text-gray-300">"{query}" is not found, try with another one..</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-8">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {movies.length > 0 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        )}
      </div>
    </div>
  );
};

export default App;