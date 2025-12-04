import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { WatchedMovie } from '../../types';
import { MAX_WATCHED_MOVIES } from '../../types';

interface WatchedState {
    movies: WatchedMovie[];
    excludeFromSuggestions: boolean;
}

// Cargar desde localStorage
const loadFromStorage = (): WatchedState => {
    try {
        const stored = localStorage.getItem('watchedMovies');
        const excludeSetting = localStorage.getItem('excludeWatched');
        return {
            movies: stored ? JSON.parse(stored) : [],
            excludeFromSuggestions: excludeSetting === 'true',
        };
    } catch {
        return { movies: [], excludeFromSuggestions: false };
    }
};

const saveToStorage = (movies: WatchedMovie[], exclude: boolean) => {
    localStorage.setItem('watchedMovies', JSON.stringify(movies));
    localStorage.setItem('excludeWatched', String(exclude));
};

const initialState: WatchedState = loadFromStorage();

const watchedSlice = createSlice({
    name: 'watched',
    initialState,
    reducers: {
        addWatchedMovie: (state, action: PayloadAction<Omit<WatchedMovie, 'addedAt'>>) => {
            // Verificar si ya existe
            if (state.movies.some((m) => m.id === action.payload.id)) {
                return;
            }

            // Verificar límite
            if (state.movies.length >= MAX_WATCHED_MOVIES) {
                return;
            }

            const newMovie: WatchedMovie = {
                ...action.payload,
                addedAt: new Date().toISOString(),
            };

            state.movies.unshift(newMovie);
            saveToStorage(state.movies, state.excludeFromSuggestions);
        },
        removeWatchedMovie: (state, action: PayloadAction<number>) => {
            state.movies = state.movies.filter((m) => m.id !== action.payload);
            saveToStorage(state.movies, state.excludeFromSuggestions);
        },
        toggleExcludeFromSuggestions: (state) => {
            state.excludeFromSuggestions = !state.excludeFromSuggestions;
            saveToStorage(state.movies, state.excludeFromSuggestions);
        },
        clearAllWatched: (state) => {
            state.movies = [];
            saveToStorage(state.movies, state.excludeFromSuggestions);
        },
    },
});

export const {
    addWatchedMovie,
    removeWatchedMovie,
    toggleExcludeFromSuggestions,
    clearAllWatched,
} = watchedSlice.actions;
export default watchedSlice.reducer;
