/**
 * API Client Core
 * 
 * Provides centralized API communication with interceptors and error handling
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';

export interface ApiConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
  interceptors?: {
    request?: Array<(config: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>>;
    response?: Array<(response: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>>;
    error?: Array<(error: AxiosError) => any>;
  };
}

export interface ApiClient {
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>;
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>;
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>;
  instance: AxiosInstance;
}

export function createApiClient(config: ApiConfig = {}): ApiClient {
  const instance = axios.create({
    baseURL: config.baseURL || '/api',
    timeout: config.timeout || 30000,
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
  });

  // Request interceptor for auth tokens
  instance.interceptors.request.use(
    (requestConfig: InternalAxiosRequestConfig) => {
      // Auto-inject auth token if available
      const token = localStorage.getItem('auth_token');
      if (token && requestConfig.headers) {
        requestConfig.headers.Authorization = `Bearer ${token}`;
      }

      // Apply custom request interceptors
      if (config.interceptors?.request) {
        let finalConfig: any = requestConfig;
        for (const interceptor of config.interceptors.request) {
          finalConfig = interceptor(finalConfig);
        }
        return finalConfig;
      }

      return requestConfig;
    },
    (error: AxiosError) => Promise.reject(error)
  );

  // Response interceptor for error handling
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Apply custom response interceptors
      if (config.interceptors?.response) {
        let finalResponse: any = response;
        for (const interceptor of config.interceptors.response) {
          finalResponse = interceptor(finalResponse);
        }
        return finalResponse;
      }
      return response;
    },
    (error: AxiosError) => {
      // Handle common errors
      if (error.response?.status === 401) {
        // Unauthorized - clear auth and redirect
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }

      // Apply custom error interceptors
      if (config.interceptors?.error) {
        let finalError: any = error;
        for (const interceptor of config.interceptors.error) {
          finalError = interceptor(finalError);
        }
        return finalError;
      }

      return Promise.reject(error);
    }
  );

  return {
    get: <T = any>(url: string, config?: AxiosRequestConfig) =>
      instance.get<T>(url, config).then((res: AxiosResponse<T>) => res.data),
    post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
      instance.post<T>(url, data, config).then((res: AxiosResponse<T>) => res.data),
    put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
      instance.put<T>(url, data, config).then((res: AxiosResponse<T>) => res.data),
    delete: <T = any>(url: string, config?: AxiosRequestConfig) =>
      instance.delete<T>(url, config).then((res: AxiosResponse<T>) => res.data),
    patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
      instance.patch<T>(url, data, config).then((res: AxiosResponse<T>) => res.data),
    instance,
  };
}

