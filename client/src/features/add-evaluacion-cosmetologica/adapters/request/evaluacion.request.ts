import type { CreateEvaluacionApiRequest } from '../api-contract';
import type { EvaluacionFormValues } from '../../types/evaluacion-form.types';

function requireSelection<TValue extends string>(
  value: TValue | '',
  fieldLabel: string,
): TValue {
  if (!value) {
    throw new Error(`${fieldLabel} es obligatorio`);
  }
  return value;
}

export function toCreateEvaluacionApiRequest(
  values: EvaluacionFormValues,
): CreateEvaluacionApiRequest {
  if (!values.fechaEvaluacion) {
    throw new Error('La fecha de evaluación es obligatoria');
  }
  if (values.zonasATratar.length === 0) {
    throw new Error('Seleccioná al menos una zona a tratar');
  }

  const detalleAlteracion = values.detalleAlteracion.trim();
  const observaciones = values.observaciones.trim();

  return {
    fechaEvaluacion: values.fechaEvaluacion,
    fototipo: requireSelection(values.fototipo, 'El fototipo de Fitzpatrick'),
    escalaGlogau: requireSelection(values.escalaGlogau, 'La escala de Glogau'),
    biotipoCutaneo: requireSelection(values.biotipoCutaneo, 'El biotipo cutáneo'),
    gradoAlteracion: requireSelection(values.gradoAlteracion, 'El grado de alteración'),
    ...(values.gradoAlteracion !== 'SIN_ALTERACION' && detalleAlteracion
      ? { detalleAlteracion }
      : {}),
    gradoFlacidez: requireSelection(values.gradoFlacidez, 'El grado de flacidez'),
    zonasATratar: [...values.zonasATratar],
    lesionesPiel: [...values.lesionesPiel],
    ...(values.sensibilidadPiel
      ? { sensibilidadPiel: values.sensibilidadPiel }
      : {}),
    objetivos: values.objetivos.map((objetivo) => objetivo.trim()).filter(Boolean),
    ...(observaciones ? { observaciones } : {}),
  };
}
