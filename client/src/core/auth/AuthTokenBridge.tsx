import { useCallback, useEffect, useRef } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import {
  setAccessTokenGetter,
  setUnauthorizedHandler,
} from '../server/http-client';

export function AuthTokenBridge() {
  const { getAccessTokenSilently, loginWithRedirect } = useAuth0();
  const isRedirecting = useRef(false);

  const redirectToLogin = useCallback(async () => {
    if (isRedirecting.current) {
      return;
    }

    isRedirecting.current = true;
    await loginWithRedirect({
      appState: { returnTo: window.location.pathname },
    });
  }, [loginWithRedirect]);

  useEffect(() => {
    setAccessTokenGetter(() =>
      getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      }),
    );
    setUnauthorizedHandler(redirectToLogin);

    return () => {
      setAccessTokenGetter(null);
      setUnauthorizedHandler(null);
    };
  }, [getAccessTokenSilently, redirectToLogin]);

  return null;
}
