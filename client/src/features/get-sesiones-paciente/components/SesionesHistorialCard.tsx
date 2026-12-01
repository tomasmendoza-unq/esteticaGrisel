import { useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  Center,
  Group,
  Loader,
  Paper,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconAlertCircle, IconEdit, IconPlus } from '@tabler/icons-react';
import { ModalCreateSesion } from '../../add-sesion/components/ModalCreateSesion';
import { ModalEditSesion } from '../../edit-sesion/components/ModalEditSesion';
import { UploadSesionFotoButton } from '../../upload-sesion-foto/components/UploadSesionFotoButton';
import type { Sesion } from '../domain/sesion';
import { useGetSesionesPaciente } from '../hooks/use-get-sesiones';
import { SesionFotosGallery } from './SesionFotosGallery';

interface SesionesHistorialCardProps {
  pacienteId: string;
}

function formatSessionDate(value: string): string {
  const [year, month, day] = value.split('-');
  return year && month && day ? `${day}/${month}/${year}` : value;
}

function SessionTextField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Stack gap={2}>
      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
        {label}
      </Text>
      <Text size="sm" style={{ overflowWrap: 'anywhere' }}>
        {value}
      </Text>
    </Stack>
  );
}

function SessionCard({
  pacienteId,
  sesion,
  isLatest,
  onEdit,
}: {
  pacienteId: string;
  sesion: Sesion;
  isLatest: boolean;
  onEdit: () => void;
}) {
  return (
    <Paper withBorder p="md" radius="md">
      <Stack gap="md">
        <Group justify="space-between" align="center" wrap="wrap">
          <Group gap="xs">
            <Text size="sm" fw={600}>
              {formatSessionDate(sesion.fechaSesion)}
            </Text>
            {isLatest && <Badge color="teal">Última sesión</Badge>}
          </Group>
          <Button
            variant="subtle"
            color="pink"
            size="xs"
            leftSection={<IconEdit size={14} />}
            onClick={onEdit}
          >
            Editar
          </Button>
        </Group>

        <SessionTextField
          label="Procedimientos realizados"
          value={sesion.procedimientosRealizados}
        />

        {sesion.productosAplicados && (
          <SessionTextField
            label="Productos aplicados en gabinete"
            value={sesion.productosAplicados}
          />
        )}

        {sesion.sugerenciasDomiciliarias && (
          <Paper withBorder p="sm" radius="sm" bg="pink.0">
            <SessionTextField
              label="Sugerencias de rutina domiciliaria"
              value={sesion.sugerenciasDomiciliarias}
            />
          </Paper>
        )}

        {sesion.observaciones && (
          <SessionTextField
            label="Observaciones"
            value={sesion.observaciones}
          />
        )}

        <Paper withBorder p="sm" radius="sm">
          <Stack gap="sm">
            <Group justify="space-between" align="center">
              <Text size="sm" fw={600}>
                Fotografías
              </Text>
              <Text size="xs" c="dimmed">
                {sesion.fotos.length}/10
              </Text>
            </Group>
            <SesionFotosGallery
              pacienteId={pacienteId}
              sesionId={sesion.id}
              fotos={sesion.fotos}
            />
            <UploadSesionFotoButton
              pacienteId={pacienteId}
              sesionId={sesion.id}
              fotosCount={sesion.fotos.length}
            />
          </Stack>
        </Paper>
      </Stack>
    </Paper>
  );
}

export function SesionesHistorialCard({
  pacienteId,
}: SesionesHistorialCardProps) {
  const [createOpened, { open: openCreate, close: closeCreate }] =
    useDisclosure(false);
  const [sesionToEdit, setSesionToEdit] = useState<Sesion | null>(null);
  const {
    data: sesiones = [],
    isLoading,
    isError,
    error,
  } = useGetSesionesPaciente(pacienteId);

  return (
    <>
      <Card withBorder radius="md" p="lg">
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap">
            <Group gap="sm">
              <Title order={4}>Historial de Sesiones</Title>
              <Badge color="pink" variant="light">
                {isLoading
                  ? 'Cargando'
                  : `${sesiones.length} ${
                      sesiones.length === 1 ? 'sesión' : 'sesiones'
                    }`}
              </Badge>
            </Group>
            <Button
              color="pink"
              leftSection={<IconPlus size={16} />}
              onClick={openCreate}
            >
              Nueva sesión
            </Button>
          </Group>

          {isLoading && (
            <Center py="md">
              <Loader color="pink" />
            </Center>
          )}

          {isError && (
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="No se pudo cargar el historial de sesiones"
              color="red"
            >
              {error instanceof Error
                ? error.message
                : 'No se pudo conectar con el servidor.'}
            </Alert>
          )}

          {!isLoading && !isError && sesiones.length === 0 && (
            <Stack align="center" gap="sm" py="md">
              <Text size="sm" c="dimmed" ta="center">
                Todavía no hay sesiones registradas para este paciente.
              </Text>
              <Button
                variant="light"
                color="pink"
                leftSection={<IconPlus size={16} />}
                onClick={openCreate}
              >
                Registrar primera sesión
              </Button>
            </Stack>
          )}

          {!isLoading && !isError && sesiones.length > 0 && (
            <Stack gap="md">
              {sesiones.map((sesion, index) => (
                <SessionCard
                  key={sesion.id}
                  pacienteId={pacienteId}
                  sesion={sesion}
                  isLatest={index === 0}
                  onEdit={() => setSesionToEdit(sesion)}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Card>

      <ModalCreateSesion
        pacienteId={pacienteId}
        opened={createOpened}
        onClose={closeCreate}
      />

      {sesionToEdit && (
        <ModalEditSesion
          key={sesionToEdit.id}
          pacienteId={pacienteId}
          sesion={sesionToEdit}
          opened
          onClose={() => setSesionToEdit(null)}
        />
      )}
    </>
  );
}
