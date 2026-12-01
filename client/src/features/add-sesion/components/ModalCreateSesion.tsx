import { Modal } from '@mantine/core';
import { SimpleForm } from '../../../shared/SimpleForm';
import { toCreateSesionApiRequest } from '../adapters/request/sesion.request';
import type {
  CreateSesionApiRequest,
  SesionApiResponse,
} from '../adapters/api-contract';
import { createSesionForm } from '../forms/sesion.form';
import { useAddSesion } from '../hooks/use-add-sesion';
import type { SesionFormValues } from '../types/sesion-form.types';

interface ModalCreateSesionProps {
  pacienteId: string;
  opened: boolean;
  onClose: () => void;
}

export function ModalCreateSesion({
  pacienteId,
  opened,
  onClose,
}: ModalCreateSesionProps) {
  const addSesion = useAddSesion(pacienteId);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Nueva sesión"
      size="lg"
      centered
    >
      {opened && (
        <SimpleForm<
          SesionFormValues,
          CreateSesionApiRequest,
          SesionApiResponse
        >
          form={createSesionForm()}
          adapter={toCreateSesionApiRequest}
          onSubmit={addSesion.mutateAsync}
          notifications={{
            successTitle: 'Sesión registrada',
            successMessage: 'La sesión se guardó correctamente.',
            errorTitle: 'No se pudo registrar la sesión',
            errorFallbackMessage: 'Ocurrió un error al guardar la sesión.',
          }}
          onSuccess={onClose}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
}
