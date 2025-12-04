import axios from 'axios';
import type { Mood, Action, Source, RecommendationResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export async function getRecommendations(
    mood: Mood,
    action: Action,
    source: Source,
    excludeMovies: number[] = []
): Promise<RecommendationResponse> {
    const response = await api.post<RecommendationResponse>('/api/movies/recommendations', {
        mood,
        action,
        source,
        excludeMovies,
    });
    return response.data;
}

export async function checkHealth(): Promise<{ tmdbAvailable: boolean }> {
    const response = await api.get<{ tmdbAvailable: boolean }>('/api/movies/health');
    return response.data;
}
