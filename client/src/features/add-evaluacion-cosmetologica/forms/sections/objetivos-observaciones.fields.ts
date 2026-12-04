import type { SimpleFormField } from '../../../../shared/SimpleForm';
import type { EvaluacionFormValues } from '../../types/evaluacion-form.types';

export const objetivosObservacionesFields: SimpleFormField<EvaluacionFormValues>[] =
  [
    {
      name: 'objetivos',
      type: 'tags',
      label: 'Objetivos',
      placeholder: 'Escribí un objetivo y presioná Enter',
      clearable: true,
      span: 12,
    },
    {
      name: 'observaciones',
      type: 'textarea',
      label: 'Observaciones',
      placeholder:
        'Indicaciones clínicas o consideraciones para el tratamiento...',
      minRows: 3,
      span: 12,
    },
  ];
