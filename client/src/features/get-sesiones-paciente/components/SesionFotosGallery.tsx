import { useState } from 'react';
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Image,
  Modal,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import {
  IconChevronLeft,
  IconChevronRight,
  IconTrash,
} from '@tabler/icons-react';
import type { SesionFoto } from '../domain/sesion';
import { useDeleteSesionFoto } from '../../delete-sesion-foto/hooks/use-delete-sesion-foto';

interface SesionFotosGalleryProps {
  pacienteId: string;
  sesionId: string;
  fotos: SesionFoto[];
}

export function SesionFotosGallery({
  pacienteId,
  sesionId,
  fotos,
}: SesionFotosGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const isMobile = useMediaQuery('(max-width: 48em)');
  const deleteFoto = useDeleteSesionFoto();
  const activeFoto = activeIndex === null ? undefined : fotos[activeIndex];

  function closeLightbox() {
    setActiveIndex(null);
    setConfirmDelete(false);
  }

  function deleteActiveFoto() {
    if (!activeFoto) {
      return;
    }

    deleteFoto.mutate(
      { pacienteId, sesionId, fotoId: activeFoto.id },
      { onSuccess: closeLightbox },
    );
  }

  return (
    <>
      {fotos.length > 0 && (
        <SimpleGrid cols={{ base: 3, xs: 4, sm: 5, md: 6 }} spacing="xs">
          {fotos.map((foto, index) => (
            <UnstyledButton
              key={foto.id}
              aria-label={`Ver foto ${index + 1}${foto.etiqueta ? `: ${foto.etiqueta}` : ''}`}
              onClick={() => setActiveIndex(index)}
              style={{
                position: 'relative',
                display: 'block',
                overflow: 'hidden',
                borderRadius: 'var(--mantine-radius-sm)',
              }}
            >
              <Image
                src={foto.url}
                alt={foto.etiqueta ?? `Foto ${index + 1} de la sesión`}
                w={{ base: 80, sm: 96 }}
                h={{ base: 80, sm: 96 }}
                fit="cover"
                radius="sm"
              />
              {foto.etiqueta && (
                <Badge
                  size="xs"
                  variant="filled"
                  color="dark"
                  style={{
                    position: 'absolute',
                    bottom: 4,
                    left: 4,
                    maxWidth: 'calc(100% - 8px)',
                  }}
                >
                  {foto.etiqueta}
                </Badge>
              )}
            </UnstyledButton>
          ))}
        </SimpleGrid>
      )}

      <Modal
        opened={activeFoto !== undefined}
        onClose={closeLightbox}
        title={activeFoto?.etiqueta ?? 'Fotografía de la sesión'}
        size="xl"
        centered
        fullScreen={isMobile}
      >
        {activeFoto && activeIndex !== null && (
          <Stack gap="md">
            <Group justify="space-between">
              <ActionIcon
                variant="light"
                aria-label="Foto anterior"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex(activeIndex - 1)}
              >
                <IconChevronLeft size={18} />
              </ActionIcon>
              <Text size="sm" c="dimmed">
                {activeIndex + 1} de {fotos.length}
              </Text>
              <ActionIcon
                variant="light"
                aria-label="Foto siguiente"
                disabled={activeIndex === fotos.length - 1}
                onClick={() => setActiveIndex(activeIndex + 1)}
              >
                <IconChevronRight size={18} />
              </ActionIcon>
            </Group>

            <Image
              src={activeFoto.url}
              alt={activeFoto.etiqueta ?? 'Fotografía de la sesión'}
              fit="contain"
              h="70vh"
              mah={760}
            />

            <Group justify="space-between" align="center">
              <Text size="sm" c="dimmed">
                {new Date(activeFoto.createdAt).toLocaleString()}
              </Text>
              {!confirmDelete && (
                <Button
                  color="red"
                  variant="light"
                  leftSection={<IconTrash size={16} />}
                  onClick={() => setConfirmDelete(true)}
                >
                  Eliminar foto
                </Button>
              )}
            </Group>

            {confirmDelete && (
              <Paper withBorder p="sm" radius="sm">
                <Stack gap="xs">
                  <Text size="sm">¿Querés eliminar esta foto?</Text>
                  <Group justify="flex-end">
                    <Button
                      variant="default"
                      onClick={() => setConfirmDelete(false)}
                      disabled={deleteFoto.isPending}
                    >
                      Cancelar
                    </Button>
                    <Button
                      color="red"
                      loading={deleteFoto.isPending}
                      onClick={deleteActiveFoto}
                    >
                      Eliminar
                    </Button>
                  </Group>
                </Stack>
              </Paper>
            )}
          </Stack>
        )}
      </Modal>
    </>
  );
}
