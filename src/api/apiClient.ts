import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

import { API_BASE_URL, API_TIMEOUT_MS } from '@config/env';
import { getAccessToken, refreshAccessToken, clearAuthTokens } from '@services/authService';

/**
 * Centralized Axios instance. Every API call in the app should go through this
 * client rather than calling axios directly, so auth, retries, timeouts, and
 * error shape are consistent everywhere.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

// --- Request interceptor: attach auth token, API version header ---
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['X-API-Version'] = 'v1';
  return config;
});

// --- Response interceptor: token refresh on 401, retry on transient errors ---
let isRefreshing = false;
let pendingQueue: Array<() => void> = [];

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
      _retryCount?: number;
    };

    if (!originalRequest) return Promise.reject(error);

    // 401 → attempt exactly one silent token refresh, then retry the original request.
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        // Queue the request until the in-flight refresh resolves, to avoid a refresh stampede.
        return new Promise((resolve) => {
          pendingQueue.push(() => resolve(apiClient(originalRequest)));
        });
      }

      isRefreshing = true;
      try {
        await refreshAccessToken();
        pendingQueue.forEach((run) => run());
        pendingQueue = [];
        return apiClient(originalRequest);
      } catch (refreshError) {
        pendingQueue = [];
        clearAuthTokens();
        // Redirect-to-login is handled by the auth store subscriber, not here,
        // to keep this module free of routing/UI concerns (Separation of Concerns).
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Retry transient network/5xx errors up to 2 times with exponential backoff.
    const isRetriable =
      !error.response || (error.response.status >= 500 && error.response.status < 600);
    const retryCount = originalRequest._retryCount ?? 0;

    if (isRetriable && retryCount < 2) {
      originalRequest._retryCount = retryCount + 1;
      const backoffMs = 300 * 2 ** retryCount;
      await new Promise((resolve) => setTimeout(resolve, backoffMs));
      return apiClient(originalRequest);
    }

    return Promise.reject(normalizeApiError(error));
  },
);

/**
 * Normalizes any Axios error into a consistent shape the UI can rely on,
 * without leaking stack traces or internal error details to the client
 * (Secure API error handling requirement).
 */
export interface NormalizedApiError {
  status: number | null;
  message: string;
  code?: string;
}

function normalizeApiError(error: AxiosError): NormalizedApiError {
  const data = error.response?.data as { message?: string; code?: string } | undefined;
  return {
    status: error.response?.status ?? null,
    message: data?.message ?? 'Something went wrong. Please try again.',
    code: data?.code,
  };
}

/** Helper for components that need a cancellable request (e.g. search-as-you-type). */
export function createCancelToken() {
  const controller = new AbortController();
  return { signal: controller.signal, cancel: () => controller.abort() };
}
