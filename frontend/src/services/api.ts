import axios from 'axios';

type ApiActivityListener = (pending: boolean) => void;
const activityListeners = new Set<ApiActivityListener>();
let pendingMutations = 0;

const notifyActivity = () => {
  const pending = pendingMutations > 0;
  activityListeners.forEach((listener) => listener(pending));
};

export const subscribeToApiActivity = (listener: ApiActivityListener) => {
  activityListeners.add(listener);
  return () => {
    activityListeners.delete(listener);
  };
};

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim();
const cleanBaseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const apiBaseUrl = cleanBaseUrl
  ? cleanBaseUrl.endsWith('/api')
    ? cleanBaseUrl
    : `${cleanBaseUrl}/api`
  : '/api';

export const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  if ((config.method || 'get').toLowerCase() !== 'get') {
    pendingMutations += 1;
    notifyActivity();
  }
  return config;
});

const completeMutation = (config?: { method?: string }) => {
  if ((config?.method || 'get').toLowerCase() !== 'get') {
    pendingMutations = Math.max(0, pendingMutations - 1);
    notifyActivity();
  }
};

// Response interceptor to catch 401 and attempt automatic token refresh
api.interceptors.response.use(
  (response) => {
    completeMutation(response.config);
    return response;
  },
  async (error) => {
    completeMutation(error.config);
    const originalRequest = error.config;
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/refresh')
    ) {
      originalRequest._retry = true;
      try {
        await api.post('/auth/refresh', {}, { withCredentials: true });
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh token expired or revoked
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

