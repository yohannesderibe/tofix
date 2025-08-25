// src/api/axios.ts
import axios, { 
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError
} from 'axios';

// 1. from your backend team or API documentation
const API_BASE_URL = 'https://localhost:7248/api'; 

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json'
  },
  timeout: 1000000,
});

// Request interceptor
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('authToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
     // Set Content-Type for JSON requests only:
    if (config.data && !(config.data instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
    } else {
      // Let browser set the Content-Type for FormData (multipart)
      delete config.headers['Content-Type'];
    }
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    // Handle errors according to backend's error format
    if (error.response) {
      const backendError = error.response.data as {
        message?: string;
        errors?: Record<string, string[]>;
      };
      console.error('Backend error:', backendError);
    }
    return Promise.reject(error);
  }
);

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;