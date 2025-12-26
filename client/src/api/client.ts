import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth API
export const authAPI = {
    register: (data: { email: string; password: string; nickname: string }) =>
        api.post('/auth/register', data),

    login: (data: { email: string; password: string }) =>
        api.post('/auth/login', data),

    getMe: () =>
        api.get('/auth/me'),
};

// Contests API
export const contestsAPI = {
    getAll: (params?: { status?: string; page?: number; limit?: number }) =>
        api.get('/contests', { params }),

    getById: (id: string) =>
        api.get(`/contests/${id}`),

    getEntries: (contestId: string, params?: { sort_by?: string; page?: number; limit?: number }) =>
        api.get(`/contests/${contestId}/entries`, { params }),

    submitEntry: (contestId: string, data: { sns_video_url: string; description?: string }) =>
        api.post(`/contests/${contestId}/entries`, data),

    getResults: (contestId: string) =>
        api.get(`/contests/${contestId}/results`),
};

// Entries API
export const entriesAPI = {
    vote: (entryId: string) =>
        api.post(`/entries/${entryId}/vote`),

    getVoteStatus: (entryId: string) =>
        api.get(`/entries/${entryId}/vote-status`),

    getMyVotes: (contestId: string) =>
        api.get(`/entries/contest/${contestId}/my-votes`),
};

export default api;
