import type { ReactNode } from 'react';
import { Auth0Provider } from '@auth0/auth0-react';
import { Alert, Center, Stack, Text } from '@mantine/core';
import { useNavigate } from 'react-router';
import { AuthTokenBridge } from './AuthTokenBridge';

interface Auth0ProviderWithNavigateProps {
  children: ReactNode;
}

export function Auth0ProviderWithNavigate({
  children,
}: Auth0ProviderWithNavigateProps) {
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL;
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;
  const missingVariables: string[] = [];

  if (!apiUrl) {
    missingVariables.push('VITE_API_URL');
  }
  if (!domain) {
    missingVariables.push('VITE_AUTH0_DOMAIN');
  }
  if (!clientId) {
    missingVariables.push('VITE_AUTH0_CLIENT_ID');
  }
  if (!audience) {
    missingVariables.push('VITE_AUTH0_AUDIENCE');
  }

  if (missingVariables.length > 0) {
    return (
      <Center mih="100vh" p="md">
        <Alert color="red" title="Falta configuración del frontend">
          <Stack gap="xs">
            <Text size="sm">
              Configurá estas variables de entorno para iniciar la aplicación:
            </Text>
            <Text size="sm" ff="monospace">
              {missingVariables.join(', ')}
            </Text>
          </Stack>
        </Alert>
      </Center>
    );
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience,
      }}
      cacheLocation="localstorage"
      useRefreshTokens
      onRedirectCallback={(appState) => {
        const returnTo =
          typeof appState?.returnTo === 'string' ? appState.returnTo : '/';
        navigate(returnTo, { replace: true });
      }}
    >
      <AuthTokenBridge />
      {children}
    </Auth0Provider>
  );
}
