import { Modal } from '@mantine/core';
import { SimpleForm } from '../../../shared/SimpleForm';
import { toCreateEvaluacionApiRequest } from '../adapters/request/evaluacion.request';
import type {
  CreateEvaluacionApiRequest,
  EvaluacionApiResponse,
} from '../adapters/api-contract';
import { addEvaluacionForm } from '../forms/add-evaluacion.form';
import { useAddEvaluacion } from '../hooks/use-add-evaluacion';
import type { EvaluacionFormValues } from '../types/evaluacion-form.types';

interface ModalCreateEvaluacionProps {
  pacienteId: string;
  opened: boolean;
  onClose: () => void;
}

export function ModalCreateEvaluacion({
  pacienteId,
  opened,
  onClose,
}: ModalCreateEvaluacionProps) {
  const addEvaluacion = useAddEvaluacion(pacienteId);

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Nueva evaluación cosmetológica"
      size="xl"
      centered
    >
      {opened && (
        <SimpleForm<
          EvaluacionFormValues,
          CreateEvaluacionApiRequest,
          EvaluacionApiResponse
        >
          form={addEvaluacionForm}
          adapter={toCreateEvaluacionApiRequest}
          onSubmit={addEvaluacion.mutateAsync}
          notifications={{
            successTitle: 'Evaluación registrada',
            successMessage: 'La evaluación cosmetológica se guardó correctamente.',
            errorTitle: 'No se pudo registrar la evaluación',
            errorFallbackMessage: 'Ocurrió un error al guardar la evaluación.',
          }}
          onSuccess={onClose}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
}
