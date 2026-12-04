import type { SimpleFormField } from '../../../../shared/SimpleForm';
import {
  ALTERACION_OPTIONS,
  BIOTIPO_OPTIONS,
  FOTOTIPO_DESCRIPTIONS,
  FOTOTIPO_OPTIONS,
  GLOGAU_DESCRIPTIONS,
  GLOGAU_OPTIONS,
  SENSIBILIDAD_OPTIONS,
} from '../../../get-evaluaciones-paciente/domain/evaluacion';
import type { EvaluacionFormValues } from '../../types/evaluacion-form.types';

export const diagnosticoCutaneoFields: SimpleFormField<EvaluacionFormValues>[] = [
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
    name: 'sensibilidadPiel',
    type: 'select',
    label: 'Sensibilidad',
    placeholder: 'Seleccioná una opción',
    data: SENSIBILIDAD_OPTIONS,
    clearable: true,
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
];
