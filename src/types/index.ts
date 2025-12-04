export interface Movie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
}

export type Mood = 'alegria' | 'tristeza' | 'miedo' | 'enojo' | 'asco';
export type Action = 'potenciar' | 'contrarrestar';
export type Source = 'tmdb' | 'ai';

export interface RecommendationResponse {
    movies: Movie[];
    source: Source;
    fallback: boolean;
}

export interface WatchedMovie {
    id: number;
    title: string;
    poster_path: string | null;
    addedAt: string;
}

export const MOODS: { id: Mood; label: string; emoji: string; color: string }[] = [
    { id: 'alegria', label: 'Alegría', emoji: '😊', color: 'from-yellow-400 to-orange-400' },
    { id: 'tristeza', label: 'Tristeza', emoji: '😢', color: 'from-blue-400 to-blue-600' },
    { id: 'miedo', label: 'Miedo', emoji: '😨', color: 'from-purple-500 to-purple-700' },
    { id: 'enojo', label: 'Enojo', emoji: '😠', color: 'from-red-500 to-red-700' },
    { id: 'asco', label: 'Asco', emoji: '🤢', color: 'from-green-500 to-green-700' },
];

export const MAX_WATCHED_MOVIES = 100;
