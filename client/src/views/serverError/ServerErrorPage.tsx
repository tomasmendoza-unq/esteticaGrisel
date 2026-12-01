import { Button, Center, Stack, Text, Title } from '@mantine/core';
import { IconRefresh } from '@tabler/icons-react';

export function ServerErrorPage() {
  return (
    <Center h="60vh">
      <Stack align="center" gap="sm">
        <Title order={1} c="red">
          500
        </Title>
        <Title order={3}>Error inesperado del servidor</Title>
        <Text c="dimmed" size="sm" ta="center" maw={380}>
          Ocurrió un problema al procesar la solicitud. Intentá recargar la página.
        </Text>
        <Button
          mt="sm"
          color="pink"
          leftSection={<IconRefresh size={16} />}
          onClick={() => window.location.reload()}
        >
          Reintentar
        </Button>
      </Stack>
    </Center>
  );
}
