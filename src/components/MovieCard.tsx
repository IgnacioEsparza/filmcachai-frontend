import type { Movie } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addWatchedMovie, removeWatchedMovie } from '../store/slices/watchedSlice';

interface MovieCardProps {
    movie: Movie;
    showAddToWatched?: boolean;
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export default function MovieCard({ movie, showAddToWatched = true }: MovieCardProps) {
    const dispatch = useAppDispatch();
    const watchedMovies = useAppSelector((state) => state.watched.movies);
    const isWatched = watchedMovies.some((m) => m.id === movie.id);

    const handleToggleWatched = () => {
        if (isWatched) {
            dispatch(removeWatchedMovie(movie.id));
        } else {
            dispatch(addWatchedMovie({
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
            }));
        }
    };

    return (
        <div className="group relative bg-gray-800/60 backdrop-blur-sm rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
            {/* Poster */}
            <div className="relative aspect-[2/3] overflow-hidden">
                {movie.poster_path ? (
                    <img
                        src={`${TMDB_IMAGE_BASE}${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                        <span className="text-6xl">🎬</span>
                    </div>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />

                {/* Rating badge */}
                <div className="absolute top-3 right-3 bg-yellow-500/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <span className="text-sm">⭐</span>
                    <span className="text-gray-900 font-bold text-sm">
                        {movie.vote_average?.toFixed(1) || 'N/A'}
                    </span>
                </div>

                {/* Watched indicator */}
                {isWatched && (
                    <div className="absolute top-3 left-3 bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                        <span className="text-white text-xs font-medium">✓ Vista</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="text-white font-bold text-lg leading-tight mb-2 line-clamp-2">
                    {movie.title}
                </h3>

                <p className="text-gray-400 text-sm mb-1">
                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'Año desconocido'}
                </p>

                <p className="text-gray-300 text-sm line-clamp-3 mb-4">
                    {movie.overview || 'Sin descripción disponible.'}
                </p>

                {/* Add to watched button */}
                {showAddToWatched && (
                    <button
                        onClick={handleToggleWatched}
                        className={`
              w-full py-2 px-4 rounded-lg font-medium text-sm
              transition-all duration-200
              ${isWatched
                                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30'
                                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                            }
            `}
                    >
                        {isWatched ? '✕ Quitar de vistas' : '+ Agregar a vistas'}
                    </button>
                )}
            </div>
        </div>
    );
}
