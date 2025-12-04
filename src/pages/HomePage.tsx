import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MoodButton from '../components/MoodButton';
import MovieCard from '../components/MovieCard';
import SourceSwitch from '../components/SourceSwitch';
import ActionModal from '../components/ActionModal';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setMood, setAction, setSource, resetSelection, fetchRecommendations } from '../store/slices/moodSlice';
import { MOODS, type Mood, type Action } from '../types';

export default function HomePage() {
    const dispatch = useAppDispatch();
    const { selectedMood, selectedAction, source, movies, loading, error, fallback } = useAppSelector(
        (state) => state.mood
    );
    const { movies: watchedMovies, excludeFromSuggestions } = useAppSelector((state) => state.watched);

    const selectedMoodData = MOODS.find((m) => m.id === selectedMood);

    const handleMoodSelect = (mood: Mood) => {
        dispatch(setMood(mood));
    };

    const handleActionSelect = (action: Action) => {
        dispatch(setAction(action));
    };

    const handleCloseModal = () => {
        dispatch(resetSelection());
    };

    const handleSourceChange = (newSource: 'tmdb' | 'ai') => {
        dispatch(setSource(newSource));
    };

    useEffect(() => {
        if (selectedMood && selectedAction) {
            const excludeMovies = excludeFromSuggestions ? watchedMovies.map((m) => m.id) : [];
            dispatch(fetchRecommendations({ mood: selectedMood, action: selectedAction, source, excludeMovies }));
        }
    }, [selectedMood, selectedAction, source, dispatch, excludeFromSuggestions, watchedMovies]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Animated background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Header */}
                <header className="text-center mb-12">
                    <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-4">
                        🎬 Movie Mood
                    </h1>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        Descubre películas perfectas para tu estado de ánimo actual
                    </p>

                    {/* Navigation */}
                    <Link
                        to="/watched"
                        className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white rounded-full transition-all duration-200 backdrop-blur-sm border border-gray-700/50"
                    >
                        <span>📋</span>
                        <span>Películas Vistas ({watchedMovies.length})</span>
                    </Link>
                </header>

                {/* Source Switch */}
                <div className="flex justify-center mb-10">
                    <SourceSwitch source={source} onChange={handleSourceChange} />
                </div>

                {/* Mood Buttons */}
                <section className="mb-12">
                    <h2 className="text-center text-xl font-semibold text-gray-300 mb-6">
                        ¿Cómo te sientes hoy?
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
                        {MOODS.map((mood) => (
                            <MoodButton
                                key={mood.id}
                                mood={mood}
                                isSelected={selectedMood === mood.id}
                                onClick={handleMoodSelect}
                            />
                        ))}
                    </div>
                </section>

                {/* Loading State */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mb-4" />
                        <p className="text-gray-400">Buscando películas perfectas para ti...</p>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="max-w-md mx-auto mb-8 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-center">
                        <p className="text-red-400">{error}</p>
                        <button
                            onClick={() => dispatch(resetSelection())}
                            className="mt-3 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors"
                        >
                            Intentar de nuevo
                        </button>
                    </div>
                )}

                {/* Fallback Notice */}
                {fallback && movies.length > 0 && (
                    <div className="max-w-md mx-auto mb-8 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-xl text-center">
                        <p className="text-yellow-400 text-sm">
                            ⚠️ TMDB no está disponible. Mostrando resultados generados por IA.
                        </p>
                    </div>
                )}

                {/* Movies Grid */}
                {movies.length > 0 && !loading && (
                    <section>
                        <div className="flex items-center justify-between mb-6 max-w-6xl mx-auto">
                            <h2 className="text-2xl font-bold text-white">
                                Películas recomendadas
                            </h2>
                            <button
                                onClick={() => dispatch(resetSelection())}
                                className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 rounded-lg transition-colors"
                            >
                                Nueva búsqueda
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
                            {movies.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Action Modal */}
                <ActionModal
                    isOpen={!!selectedMood && !selectedAction}
                    moodLabel={selectedMoodData?.label || ''}
                    onSelect={handleActionSelect}
                    onClose={handleCloseModal}
                />
            </div>
        </div>
    );
}
