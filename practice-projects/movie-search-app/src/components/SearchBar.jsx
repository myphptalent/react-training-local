import { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            onSearch(query);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [query, onSearch]);

    const handleChange = (event) => {
        setQuery(event.target.value);
    };

    return (
        <div className="flex justify-center mb-8">
            <input
                type="text"
                placeholder="Search for movies..."
                value={query}
                onChange={handleChange}
                className="w-full sm:w-96 px-6 py-3 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 border-slate-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 shadow-lg hover:border-slate-500"
            />
        </div>
    );
};

export default SearchBar;