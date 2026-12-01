import type { EditPacienteFormValues } from '../../types/edit-paciente.types';
import type { UpdatePacienteApiRequest } from '../api-contract';

const emptyToUndefined = (val: string | null): string | undefined => {
  const trimmed = val?.trim() ?? '';
  return trimmed.length > 0 ? trimmed : undefined;
};

export function toUpdatePacienteApiRequest(
  values: EditPacienteFormValues,
): UpdatePacienteApiRequest {
  const { anamnesis } = values;

  return {
    nombre: values.nombre.trim(),
    apellido: values.apellido.trim(),
    dni: emptyToUndefined(values.dni),
    telefono: values.telefono.trim(),
    email: emptyToUndefined(values.email),
    fechaNacimiento: emptyToUndefined(values.fechaNacimiento),
    ocupacion: emptyToUndefined(values.ocupacion),
    profesionalTratante: emptyToUndefined(values.profesionalTratante),
    anamnesis: {
      antecedentesMedicos: anamnesis.antecedentesMedicos,
      tomaMedicacion: anamnesis.tomaMedicacion,
      detalleMedicacion: anamnesis.tomaMedicacion
        ? emptyToUndefined(anamnesis.detalleMedicacion)
        : undefined,
      alergias: anamnesis.alergias,
      detalleAlergias:
        anamnesis.alergias.length > 0
          ? emptyToUndefined(anamnesis.detalleAlergias)
          : undefined,
      embarazoOLactancia: anamnesis.embarazoOLactancia,
      usaMarcapasosOProtesisMetalicas:
        anamnesis.usaMarcapasosOProtesisMetalicas,
      observacionesGenerales:
        emptyToUndefined(anamnesis.observacionesGenerales),
    },
  };
}
