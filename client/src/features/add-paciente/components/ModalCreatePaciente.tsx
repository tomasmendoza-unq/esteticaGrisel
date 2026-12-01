import { Modal } from '@mantine/core';
import { SimpleForm } from '../../../shared/SimpleForm';
import { toCreatePacienteApiRequest } from '../adapters/request/paciente.request';
import type {
  CreatePacienteApiRequest,
  CreatePacienteApiResponse,
} from '../adapters/api-contract';
import { addPacienteForm } from '../forms/add-paciente.form';
import { useAddPaciente } from '../hooks/use-add-paciente';
import type { PacienteFormValues } from '../types/paciente-form.types';

interface ModalCreatePacienteProps {
  opened: boolean;
  onClose: () => void;
}

export function ModalCreatePaciente({
  opened,
  onClose,
}: ModalCreatePacienteProps) {
  const addPaciente = useAddPaciente();

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Registrar Nuevo Paciente"
      size="lg"
      centered
    >
      {opened && (
        <SimpleForm<
          PacienteFormValues,
          CreatePacienteApiRequest,
          CreatePacienteApiResponse
        >
          form={addPacienteForm}
          adapter={toCreatePacienteApiRequest}
          onSubmit={addPaciente.mutateAsync}
          notifications={{
            successTitle: 'Paciente registrado',
            successMessage: 'Los datos del paciente se guardaron correctamente.',
            errorTitle: 'No se pudo registrar el paciente',
            errorFallbackMessage: 'Ocurrió un error al guardar.',
          }}
          onSuccess={onClose}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
}
