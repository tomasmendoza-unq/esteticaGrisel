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
    telefono: values.telefono.trim(),
    email: emptyToUndefined(values.email),
    fechaNacimiento: emptyToUndefined(values.fechaNacimiento),
    ocupacion: emptyToUndefined(values.ocupacion),
    domicilio: emptyToUndefined(values.domicilio),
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
      tratamientosAnteriores: anamnesis.tratamientosAnteriores
        .map((item) => item.trim())
        .filter(Boolean),
      diabetes: anamnesis.diabetes,
      cancer: anamnesis.cancer,
      covid: anamnesis.covid,
      secuelasCovid: anamnesis.covid
        ? emptyToUndefined(anamnesis.secuelasCovid)
        : undefined,
      embarazo: anamnesis.embarazo,
      lactancia: anamnesis.lactancia,
      marcapasos: anamnesis.marcapasos,
      enfermedadesHormonales: anamnesis.enfermedadesHormonales,
      detalleEnfermedadesHormonales: anamnesis.enfermedadesHormonales
        ? emptyToUndefined(anamnesis.detalleEnfermedadesHormonales)
        : undefined,
      anticonceptivos: anamnesis.anticonceptivos,
      tieneImplantes: anamnesis.tieneImplantes,
      detalleImplante: anamnesis.tieneImplantes
        ? anamnesis.detalleImplante.trim() || null
        : null,
      cirugias: anamnesis.cirugias
        .map((item) => item.trim())
        .filter(Boolean),
      tomaAlcohol: anamnesis.tomaAlcohol,
      fuma: anamnesis.fuma,
      tomaSol: anamnesis.tomaSol,
    },
  };
}
