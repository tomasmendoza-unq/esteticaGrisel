import type { SimpleFormField } from '../../../../shared/SimpleForm';
import {
  FLACIDEZ_OPTIONS,
  LESION_GROUPS,
  ZONA_GROUPS,
} from '../../../get-evaluaciones-paciente/domain/evaluacion';
import type { EvaluacionFormValues } from '../../types/evaluacion-form.types';

export const areasTratamientoFields: SimpleFormField<EvaluacionFormValues>[] = [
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
    name: 'lesionesPiel',
    type: 'chips',
    label: 'Lesiones en la piel',
    groups: LESION_GROUPS,
    span: 12,
  },
];
