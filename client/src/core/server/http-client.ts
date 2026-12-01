import { createHttpClient } from '@tomasmendoza-unq/http-client';

const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  enableLogger: import.meta.env.DEV,
});

export default http;
