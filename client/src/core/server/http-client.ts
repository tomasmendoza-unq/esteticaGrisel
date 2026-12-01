import { HttpError } from '@tomasmendoza-unq/http-client';
import { createHttpClient } from '@tomasmendoza-unq/http-client';
import { isAxiosError } from 'axios';

type AccessTokenGetter = () => Promise<string | null | undefined>;
type UnauthorizedHandler = () => Promise<void> | void;

let accessTokenGetter: AccessTokenGetter | undefined;
let unauthorizedHandler: UnauthorizedHandler | undefined;

const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  enableLogger: import.meta.env.DEV,
});

export function setAccessTokenGetter(getter: AccessTokenGetter | null): void {
  accessTokenGetter = getter ?? undefined;
}

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler ?? undefined;
}

http.interceptors.request.use(async (config) => {
  const token = await accessTokenGetter?.();
  if (token) {
    config.headers.setAuthorization(`Bearer ${token}`);
  }

  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    config.headers.delete('Content-Type');
  }
  return config;
});

http.interceptors.response.use(undefined, async (error: unknown) => {
  const status =
    error instanceof HttpError
      ? error.getStatus
      : isAxiosError(error)
        ? error.response?.status
        : undefined;

  if (status === 401) {
    await unauthorizedHandler?.();
  }
  return Promise.reject(error);
});

export default http;
