import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import Pagination from './components/Pagination';

const App = () => {
    const [query, setQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedLanguage, setSelectedLanguage] = useState('');
    
    const languages = [
        { code: '', name: 'All Languages' },
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' },
        { code: 'it', name: 'Italian' },
        { code: 'pt', name: 'Portuguese' },
        { code: 'ru', name: 'Russian' },
        { code: 'ja', name: 'Japanese' },
        { code: 'ko', name: 'Korean' },
        { code: 'zh', name: 'Chinese' },
    ];
    
    const fetchMovies = async (searchQuery, page, language) => {
        if (!searchQuery) {
            setMovies([]);
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const params = {
                api_key: '',
                query: searchQuery,
                page: page,
            };
            if (language) {
                params.with_original_language = language;
            }
            const response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
                params,
            });
            console.log(response.data.results);
            setMovies(response.data.results);
            setTotalPages(Math.min(response.data.total_pages, 10));
        } catch (err) {
            setError('Something went wrong.Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const debounceFetch = setTimeout(() => {
            fetchMovies(query, currentPage, selectedLanguage);
        }, 300);
        return () => clearTimeout(debounceFetch);
    }, [query, currentPage, selectedLanguage]);

    const handleLanguageChange = (language) => {
        setSelectedLanguage(language);
        setCurrentPage(1);
    };

    return (
        <div className="min-h-screen">
            <h1>Movie Search Application</h1>
            <div className="max-w-6xl mx-auto px-4 py-8">
                <SearchBar onSearch={setQuery} />
                <div className="flex justify-center mb-8">
                    <select 
                        value={selectedLanguage} 
                        onChange={(e) => handleLanguageChange(e.target.value)} 
                        className="px-6 py-3 rounded-lg bg-slate-700 text-white border-2 border-slate-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 shadow-lg hover:border-slate-500"
                    >
                        {languages.map(lang => (
                            <option key={lang.code} value={lang.code}>{lang.name}</option>
                        ))}
                    </select>
                </div>
                {loading && <p className="text-center py-8 text-2xl font-semibold text-blue-400 animate-pulse">Loading...</p>}
                {error && <p className="text-center py-8 text-xl text-red-400 font-semibold">{error}</p>}
                {!loading && !error && query && movies.length === 0 && (
                    <p className="text-center py-8 text-lg text-gray-300">"{query}" is not found, try with another one..</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-8">
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
                {movies.length > 0 && (
                    <Pagination 
                        currentPage={currentPage} 
                        totalPages={totalPages} 
                        onPageChange={setCurrentPage} 
                    />
                )}
            </div>
        </div>
    );
};

export default App;
