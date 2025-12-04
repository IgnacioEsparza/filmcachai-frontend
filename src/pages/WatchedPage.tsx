import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { removeWatchedMovie, toggleExcludeFromSuggestions, clearAllWatched } from '../store/slices/watchedSlice';
import { MAX_WATCHED_MOVIES } from '../types';

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w200';

export default function WatchedPage() {
    const dispatch = useAppDispatch();
    const { movies, excludeFromSuggestions } = useAppSelector((state) => state.watched);

    const handleRemove = (id: number) => {
        dispatch(removeWatchedMovie(id));
    };

    const handleToggleExclude = () => {
        dispatch(toggleExcludeFromSuggestions());
    };

    const handleClearAll = () => {
        if (confirm('¿Estás seguro de que quieres eliminar todas las películas vistas?')) {
            dispatch(clearAllWatched());
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Animated background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Header */}
                <header className="mb-8">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Volver
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">
                                📋 Películas Vistas
                            </h1>
                            <p className="text-gray-400">
                                Gestiona tu lista de películas que ya has visto
                            </p>
                        </div>

                        {/* Counter */}
                        <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl px-6 py-4 border border-gray-700/50">
                            <div className="text-center">
                                <span className="text-3xl font-bold text-white">{movies.length}</span>
                                <span className="text-gray-400 text-lg"> / {MAX_WATCHED_MOVIES}</span>
                            </div>
                            <p className="text-gray-500 text-xs mt-1">películas guardadas</p>

                            {movies.length >= MAX_WATCHED_MOVIES && (
                                <p className="text-yellow-400 text-xs mt-2 font-medium">
                                    ⚠️ Límite alcanzado
                                </p>
                            )}
                        </div>
                    </div>
                </header>

                {/* Settings */}
                <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-700/50">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={handleToggleExclude}
                                className={`
                  relative w-14 h-7 rounded-full transition-all duration-300
                  ${excludeFromSuggestions
                                        ? 'bg-gradient-to-r from-emerald-500 to-green-500'
                                        : 'bg-gray-600'
                                    }
                `}
                            >
                                <div className={`
                  absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-lg
                  transition-all duration-300
                  ${excludeFromSuggestions ? 'left-7' : 'left-0.5'}
                `} />
                            </button>
                            <div>
                                <p className="text-white font-medium">Excluir de sugerencias</p>
                                <p className="text-gray-400 text-sm">
                                    {excludeFromSuggestions
                                        ? 'Las películas vistas NO aparecerán en las recomendaciones'
                                        : 'Las películas vistas PUEDEN aparecer en las recomendaciones'
                                    }
                                </p>
                            </div>
                        </div>

                        {movies.length > 0 && (
                            <button
                                onClick={handleClearAll}
                                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors text-sm font-medium"
                            >
                                Limpiar todo
                            </button>
                        )}
                    </div>
                </section>

                {/* Empty State */}
                {movies.length === 0 && (
                    <div className="text-center py-16">
                        <span className="text-6xl mb-4 block">🎬</span>
                        <h2 className="text-2xl font-bold text-white mb-2">No hay películas vistas</h2>
                        <p className="text-gray-400 mb-6">
                            Agrega películas desde las recomendaciones para llevar un registro
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                        >
                            Buscar películas
                        </Link>
                    </div>
                )}

                {/* Movies List */}
                {movies.length > 0 && (
                    <div className="grid gap-4">
                        {movies.map((movie, index) => (
                            <div
                                key={movie.id}
                                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50 flex items-center gap-4 hover:bg-gray-800/70 transition-colors"
                            >
                                {/* Number */}
                                <span className="text-gray-500 font-mono text-sm w-8 text-center">
                                    #{index + 1}
                                </span>

                                {/* Poster */}
                                <div className="w-16 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-700">
                                    {movie.poster_path ? (
                                        <img
                                            src={`${TMDB_IMAGE_BASE}${movie.poster_path}`}
                                            alt={movie.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-2xl">
                                            🎬
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-white font-semibold truncate">{movie.title}</h3>
                                    <p className="text-gray-500 text-sm">
                                        Agregada: {new Date(movie.addedAt).toLocaleDateString('es-ES')}
                                    </p>
                                </div>

                                {/* Remove button */}
                                <button
                                    onClick={() => handleRemove(movie.id)}
                                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                    title="Eliminar de la lista"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
