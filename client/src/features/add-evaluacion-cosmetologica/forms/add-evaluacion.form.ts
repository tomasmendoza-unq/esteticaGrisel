import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import {
  ALTERACION_OPTIONS,
  BIOTIPO_OPTIONS,
  FOTOTIPO_DESCRIPTIONS,
  FOTOTIPO_OPTIONS,
  FLACIDEZ_OPTIONS,
  GLOGAU_DESCRIPTIONS,
  GLOGAU_OPTIONS,
  ZONA_GROUPS,
} from '../../get-evaluaciones-paciente/domain/evaluacion';
import type { EvaluacionFormValues } from '../types/evaluacion-form.types';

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
    {
      name: 'fototipo',
      type: 'select',
      label: 'Fototipo de Fitzpatrick',
      placeholder: 'Seleccioná un fototipo',
      data: FOTOTIPO_OPTIONS,
      descriptionByValue: FOTOTIPO_DESCRIPTIONS,
      required: true,
      section: 'Diagnóstico cutáneo',
    },
    {
      name: 'escalaGlogau',
      type: 'segmented',
      label: 'Fotoenvejecimiento — Glogau',
      data: GLOGAU_OPTIONS,
      descriptionByValue: GLOGAU_DESCRIPTIONS,
      required: true,
    },
    {
      name: 'biotipoCutaneo',
      type: 'select',
      label: 'Biotipo cutáneo',
      placeholder: 'Seleccioná un biotipo',
      data: BIOTIPO_OPTIONS,
      required: true,
    },
    {
      name: 'gradoAlteracion',
      type: 'segmented',
      label: 'Grado de alteración',
      data: ALTERACION_OPTIONS,
      required: true,
    },
    {
      name: 'detalleAlteracion',
      type: 'text',
      label: 'Detalle de la alteración',
      placeholder: 'Ej. acné comedogénico, rosácea leve...',
      span: 12,
      visibleWhen: (values) =>
        Boolean(values.gradoAlteracion) &&
        values.gradoAlteracion !== 'SIN_ALTERACION',
    },
    {
      name: 'gradoFlacidez',
      type: 'segmented',
      label: 'Grado de flacidez',
      data: FLACIDEZ_OPTIONS,
      required: true,
      section: 'Zonas y observaciones',
    },
    {
      name: 'zonasATratar',
      type: 'chips',
      label: 'Zonas a tratar',
      groups: ZONA_GROUPS,
      required: true,
      span: 12,
    },
    {
      name: 'observaciones',
      type: 'textarea',
      label: 'Observaciones',
      placeholder: 'Indicaciones clínicas o consideraciones para el tratamiento...',
      minRows: 3,
      span: 12,
    },
  ],
};
