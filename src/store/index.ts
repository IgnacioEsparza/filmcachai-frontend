import { configureStore } from '@reduxjs/toolkit';
import moodReducer from './slices/moodSlice';
import watchedReducer from './slices/watchedSlice';

export const store = configureStore({
    reducer: {
        mood: moodReducer,
        watched: watchedReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
