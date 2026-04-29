
const MovieCard = ({ movie }) => {
    const { title, poster_path, overview, vote_average } = movie;
    const rating = vote_average ? vote_average.toFixed(1) : 'N/A';
    
    return (
        <div className="bg-slate-700 rounded-xl overflow-hidden shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 transform">
            <div className="relative overflow-hidden h-80">
                <img 
                    src={`https://image.tmdb.org/t/p/w500${poster_path}`} 
                    alt={title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-yellow-500 text-slate-900 px-3 py-1 rounded-full font-bold text-sm">
                    {rating}★
                </div>
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">{title}</h3>
                <p className="text-slate-300 text-sm line-clamp-3 leading-relaxed">{overview}</p>
            </div>
        </div>
    );
};

export default MovieCard;