import { Alert, Center, Loader, Modal } from '@mantine/core';
import { HttpError } from '@tomasmendoza-unq/http-client';
import { SimpleForm } from '../../../shared/SimpleForm';
import { toUpdatePacienteApiRequest } from '../adapters/request/edit-paciente.request';
import { useEditPaciente } from '../hooks/use-edit-paciente';
import { useGetPacienteById } from '../../get-paciente-by-id/hooks/use-get-paciente-by-id';
import { createEditPacienteForm } from '../forms/edit-paciente.form';
import type { EditPacienteFormValues } from '../types/edit-paciente.types';

interface ModalEditPacienteProps {
  pacienteId: string | null;
  opened: boolean;
  onClose: () => void;
}

export function ModalEditPaciente({
  pacienteId,
  opened,
  onClose,
}: ModalEditPacienteProps) {
  const {
    data: paciente,
    isLoading,
    error,
  } = useGetPacienteById(opened && pacienteId ? pacienteId : undefined);
  const editPaciente = useEditPaciente();

  const initialValues: EditPacienteFormValues | undefined = paciente
    ? {
        nombre: paciente.nombre,
        apellido: paciente.apellido,
        telefono: paciente.telefono,
        email: paciente.email ?? '',
        fechaNacimiento: paciente.fechaNacimiento ?? null,
        ocupacion: paciente.ocupacion ?? '',
        domicilio: paciente.domicilio ?? '',
        profesionalTratante: paciente.profesionalTratante ?? '',
        anamnesis: {
          antecedentesMedicos: paciente.anamnesis.antecedentesMedicos,
          tomaMedicacion: paciente.anamnesis.tomaMedicacion,
          detalleMedicacion: paciente.anamnesis.detalleMedicacion ?? '',
          alergias: paciente.anamnesis.alergias,
          detalleAlergias: paciente.anamnesis.detalleAlergias ?? '',
          embarazoOLactancia: paciente.anamnesis.embarazoOLactancia,
          usaMarcapasosOProtesisMetalicas:
            paciente.anamnesis.usaMarcapasosOProtesisMetalicas,
          observacionesGenerales:
            paciente.anamnesis.observacionesGenerales ?? '',
          tratamientosAnteriores: paciente.anamnesis.tratamientosAnteriores,
          diabetes: paciente.anamnesis.diabetes,
          cancer: paciente.anamnesis.cancer,
          covid: paciente.anamnesis.covid,
          secuelasCovid: paciente.anamnesis.secuelasCovid ?? '',
          embarazo: paciente.anamnesis.embarazo,
          lactancia: paciente.anamnesis.lactancia,
          marcapasos: paciente.anamnesis.marcapasos,
          enfermedadesHormonales:
            paciente.anamnesis.enfermedadesHormonales,
          detalleEnfermedadesHormonales:
            paciente.anamnesis.detalleEnfermedadesHormonales ?? '',
          anticonceptivos: paciente.anamnesis.anticonceptivos,
          tieneImplantes: paciente.anamnesis.tieneImplantes,
          detalleImplante: paciente.anamnesis.detalleImplante ?? '',
          cirugias: paciente.anamnesis.cirugias,
          tomaAlcohol: paciente.anamnesis.tomaAlcohol,
          fuma: paciente.anamnesis.fuma,
          tomaSol: paciente.anamnesis.tomaSol,
        },
      }
    : undefined;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Editar Paciente"
      size="lg"
    >
      {!opened ? null : isLoading ? (
        <Center py="xl">
          <Loader color="pink" />
        </Center>
      ) : !paciente || !initialValues || !pacienteId ? (
        <Alert color="red" title="No se pudo cargar el paciente">
          {error instanceof HttpError
            ? error.getMessage
            : 'No se encontró la ficha del paciente.'}
        </Alert>
      ) : (
        <SimpleForm
          key={pacienteId}
          form={createEditPacienteForm(initialValues)}
          adapter={toUpdatePacienteApiRequest}
          onSubmit={(request) =>
            editPaciente.mutateAsync({ id: pacienteId, request })
          }
          notifications={{
            successTitle: 'Paciente actualizado',
            successMessage: `${initialValues.nombre} ${initialValues.apellido} fue actualizado correctamente.`,
            errorTitle: 'Error al actualizar',
            errorFallbackMessage: 'No se pudo actualizar el paciente.',
          }}
          onSuccess={onClose}
          onCancel={onClose}
        />
      )}
    </Modal>
  );
}
