import { createHttpClient } from '@tomasmendoza-unq/http-client';

const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  enableLogger: import.meta.env.DEV,
});

http.interceptors.request.use((config) => {
  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    config.headers.delete('Content-Type');
  }
  return config;
});

export default http;
