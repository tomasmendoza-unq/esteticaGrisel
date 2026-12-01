import { Button, Group, Modal, Stack, Text } from '@mantine/core';
import { useDeletePaciente } from '../hooks/use-delete-paciente';
import { notifyHandler } from '../../../shared/notifyHandler';

interface ConfirmDeletePacienteModalProps {
  paciente: { id: string; nombreCompleto: string } | null;
  opened: boolean;
  onClose: () => void;
  onDeleted?: () => void;
}

export function ConfirmDeletePacienteModal({
  paciente,
  opened,
  onClose,
  onDeleted,
}: ConfirmDeletePacienteModalProps) {
  const deletePaciente = useDeletePaciente();

  const handleConfirm = async () => {
    if (!paciente) return;
    try {
      const response = await deletePaciente.mutateAsync(paciente.id);
      notifyHandler({
        status: 'success',
        response,
        title: 'Paciente eliminado',
        message: `${paciente.nombreCompleto} fue eliminado del sistema.`,
      });
      onClose();
      onDeleted?.();
    } catch (error: unknown) {
      notifyHandler({
        status: 'error',
        error,
        title: 'Error al eliminar',
        fallbackMessage: 'No se pudo eliminar el paciente',
      });
    }
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Eliminar Paciente" centered size="sm">
      <Stack gap="md">
        <Text size="sm">
          ¿Estás segura de que querés eliminar a{' '}
          <Text span fw={600}>
            {paciente?.nombreCompleto}
          </Text>
          ? Esta acción eliminará también su anamnesis asociada.
        </Text>

        <Group justify="flex-end">
          <Button variant="default" onClick={onClose} disabled={deletePaciente.isPending}>
            Cancelar
          </Button>
          <Button color="red" onClick={handleConfirm} loading={deletePaciente.isPending}>
            Eliminar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
