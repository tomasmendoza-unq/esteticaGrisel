import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import type { EvaluacionFormValues } from '../types/evaluacion-form.types';
import { areasTratamientoFields } from './sections/areas-tratamiento.fields';
import { diagnosticoCutaneoFields } from './sections/diagnostico-cutaneo.fields';
import { objetivosObservacionesFields } from './sections/objetivos-observaciones.fields';

function todayAsIsoDate(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

const today = todayAsIsoDate();

export const addEvaluacionForm: SimpleFormDefinition<EvaluacionFormValues> = {
  initialValues: {
    fechaEvaluacion: today,
    fototipo: '',
    escalaGlogau: '',
    biotipoCutaneo: '',
    gradoAlteracion: '',
    detalleAlteracion: '',
    gradoFlacidez: '',
    zonasATratar: [],
    observaciones: '',
    lesionesPiel: [],
    sensibilidadPiel: '',
    objetivos: [],
  },
  validate: {
    fechaEvaluacion: (value) => {
      if (!value) {
        return 'La fecha de evaluación es obligatoria';
      }
      return value > todayAsIsoDate()
        ? 'La fecha de evaluación no puede ser futura'
        : null;
    },
    fototipo: (value) => (!value ? 'Seleccioná el fototipo de Fitzpatrick' : null),
    escalaGlogau: (value) => (!value ? 'Seleccioná la escala de Glogau' : null),
    biotipoCutaneo: (value) => (!value ? 'Seleccioná el biotipo cutáneo' : null),
    gradoAlteracion: (value) =>
      !value ? 'Seleccioná el grado de alteración' : null,
    gradoFlacidez: (value) => (!value ? 'Seleccioná el grado de flacidez' : null),
    zonasATratar: (value) =>
      value.length === 0 ? 'Seleccioná al menos una zona a tratar' : null,
  },
  submitLabel: 'Guardar evaluación',
  cancelLabel: 'Cancelar',
  fields: [
    {
      name: 'fechaEvaluacion',
      type: 'date',
      label: 'Fecha de evaluación',
      valueFormat: 'DD/MM/YYYY',
      maxDate: new Date(),
      required: true,
    },
    ...diagnosticoCutaneoFields,
    ...areasTratamientoFields,
    ...objetivosObservacionesFields,
  ],
};
