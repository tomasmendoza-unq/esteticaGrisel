import { Modal } from '@mantine/core';
import { SimpleForm } from '../../../shared/SimpleForm';
import type { Sesion } from '../../get-sesiones-paciente/domain/sesion';
import { createSesionForm } from '../../add-sesion/forms/sesion.form';
import type { SesionFormValues } from '../../add-sesion/types/sesion-form.types';
import type {
  CreateSesionApiRequest,
  SesionApiResponse,
} from '../../add-sesion/adapters/api-contract';
import { toEditSesionApiRequest } from '../adapters/request/edit-sesion.request';
import { useEditSesion } from '../hooks/use-edit-sesion';

interface ModalEditSesionProps {
  pacienteId: string;
  sesion: Sesion;
  opened: boolean;
  onClose: () => void;
}

export function ModalEditSesion({
  pacienteId,
  sesion,
  opened,
  onClose,
}: ModalEditSesionProps) {
  const editSesion = useEditSesion(pacienteId);
  const initialValues: SesionFormValues = {
    fechaSesion: sesion.fechaSesion,
    procedimientosRealizados: sesion.procedimientosRealizados,
    productosAplicados: sesion.productosAplicados ?? '',
    sugerenciasDomiciliarias: sesion.sugerenciasDomiciliarias ?? '',
    observaciones: sesion.observaciones ?? '',
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Editar sesión"
      size="lg"
      centered
    >
      {opened && (
        <SimpleForm<
          SesionFormValues,
          CreateSesionApiRequest,
          SesionApiResponse
        >
          key={sesion.id}
          form={createSesionForm(initialValues)}
          adapter={toEditSesionApiRequest}
          onSubmit={(request) =>
            editSesion.mutateAsync({ sesionId: sesion.id, request })
          }
          notifications={{
            successTitle: 'Sesión actualizada',
            successMessage: 'Los cambios de la sesión se guardaron correctamente.',
            errorTitle: 'No se pudo actualizar la sesión',
            errorFallbackMessage: 'Ocurrió un error al actualizar la sesión.',
          }}
          onSuccess={onClose}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
}
