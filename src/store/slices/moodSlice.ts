import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Movie, Mood, Action, Source, RecommendationResponse } from '../../types';
import { getRecommendations } from '../../services/api';

interface MoodState {
    selectedMood: Mood | null;
    selectedAction: Action | null;
    source: Source;
    movies: Movie[];
    loading: boolean;
    error: string | null;
    fallback: boolean;
}

const initialState: MoodState = {
    selectedMood: null,
    selectedAction: null,
    source: 'tmdb',
    movies: [],
    loading: false,
    error: null,
    fallback: false,
};

export const fetchRecommendations = createAsyncThunk<
    RecommendationResponse,
    { mood: Mood; action: Action; source: Source; excludeMovies?: number[] },
    { rejectValue: string }
>(
    'mood/fetchRecommendations',
    async ({ mood, action, source, excludeMovies }, { rejectWithValue }) => {
        try {
            const response = await getRecommendations(mood, action, source, excludeMovies);
            return response;
        } catch (error) {
            return rejectWithValue(
                error instanceof Error ? error.message : 'Error al obtener recomendaciones'
            );
        }
    }
);

const moodSlice = createSlice({
    name: 'mood',
    initialState,
    reducers: {
        setMood: (state, action: PayloadAction<Mood>) => {
            state.selectedMood = action.payload;
            state.selectedAction = null;
            state.movies = [];
            state.error = null;
        },
        setAction: (state, action: PayloadAction<Action>) => {
            state.selectedAction = action.payload;
        },
        setSource: (state, action: PayloadAction<Source>) => {
            state.source = action.payload;
        },
        resetSelection: (state) => {
            state.selectedMood = null;
            state.selectedAction = null;
            state.movies = [];
            state.error = null;
            state.fallback = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecommendations.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRecommendations.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = action.payload.movies;
                state.fallback = action.payload.fallback;
            })
            .addCase(fetchRecommendations.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Error desconocido';
            });
    },
});

export const { setMood, setAction, setSource, resetSelection } = moodSlice.actions;
export default moodSlice.reducer;
