import { useCallback, useEffect, type ReactNode } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import {
  Alert,
  Button,
  Center,
  Loader,
  Stack,
  Text,
} from '@mantine/core';
import { IconLogin } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { useLocation } from 'react-router';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { error, isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const location = useLocation();

  const startLogin = useCallback(async () => {
    await loginWithRedirect({
      appState: { returnTo: location.pathname },
    }).catch((redirectError: unknown) => {
      notifications.show({
        title: 'No se pudo iniciar sesión',
        message:
          redirectError instanceof Error
            ? redirectError.message
            : 'Ocurrió un error al redirigir a Auth0.',
        color: 'red',
      });
    });
  }, [loginWithRedirect, location.pathname]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !error) {
      void startLogin();
    }
  }, [error, isAuthenticated, isLoading, startLogin]);

  if (isLoading) {
    return (
      <Center mih="100vh">
        <Stack align="center" gap="sm">
          <Loader color="pink" />
          <Text size="sm" c="dimmed">
            Verificando sesión...
          </Text>
        </Stack>
      </Center>
    );
  }

  if (isAuthenticated) {
    return children;
  }

  if (error) {
    return (
      <Center mih="100vh" p="md">
        <Alert color="red" title="No se pudo iniciar sesión">
          <Stack gap="sm">
            <Text size="sm">{error.message}</Text>
            <Button
              color="pink"
              leftSection={<IconLogin size={16} />}
              onClick={() => void startLogin()}
            >
              Ingresar al sistema
            </Button>
          </Stack>
        </Alert>
      </Center>
    );
  }

  return (
    <Center mih="100vh">
      <Stack align="center" gap="sm">
        <Loader color="pink" />
        <Text size="sm" c="dimmed">
          Redirigiendo al inicio de sesión...
        </Text>
        <Button
          color="pink"
          leftSection={<IconLogin size={16} />}
          onClick={() => void startLogin()}
        >
          Ingresar al sistema
        </Button>
      </Stack>
    </Center>
  );
}
