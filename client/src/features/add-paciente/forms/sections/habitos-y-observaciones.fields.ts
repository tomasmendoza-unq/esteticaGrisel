import type { SimpleFormField } from '../../../../shared/SimpleForm';
import type { PacienteFormValues } from '../../types/paciente-form.types';

export const habitosYObservacionesFields: SimpleFormField<PacienteFormValues>[] =
  [
    {
      name: 'anamnesis.cirugias',
      type: 'tags',
      label: 'Cirugías',
      placeholder: 'Escribí una cirugía y presioná Enter',
      clearable: true,
      span: 12,
    },
    {
      name: 'anamnesis.tomaAlcohol',
      type: 'switch',
      label: 'Toma alcohol',
      span: 4,
    },
    {
      name: 'anamnesis.fuma',
      type: 'switch',
      label: 'Fuma',
      span: 4,
    },
    {
      name: 'anamnesis.tomaSol',
      type: 'switch',
      label: 'Toma sol',
      span: 4,
    },
    {
      name: 'anamnesis.embarazoOLactancia',
      type: 'switch',
      label: 'Embarazo o lactancia (dato anterior sin distinción)',
      span: 12,
      visibleWhen: (values) => values.anamnesis.embarazoOLactancia,
    },
    {
      name: 'anamnesis.detalleMedicacion',
      type: 'text',
      label: 'Detalle de medicación',
      placeholder: 'Indicá fármacos y dosis...',
      span: 12,
      visibleWhen: (values) => values.anamnesis.tomaMedicacion,
    },
    {
      name: 'anamnesis.observacionesGenerales',
      type: 'textarea',
      label: 'Observaciones generales',
      placeholder: 'Notas clínicas o estética relevante...',
      span: 12,
    },
  ];
