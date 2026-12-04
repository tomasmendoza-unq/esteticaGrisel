import type { SimpleFormField } from '../../../../shared/SimpleForm';
import type { PacienteFormValues } from '../../types/paciente-form.types';

export const antecedentesMedicosFields: SimpleFormField<PacienteFormValues>[] =
  [
    {
      name: 'anamnesis.antecedentesMedicos',
      type: 'tags',
      label: 'Antecedentes médicos',
      placeholder: 'Escribí una condición y presioná Enter',
      section: 'Ficha de Anamnesis',
      clearable: true,
      span: 12,
    },
    {
      name: 'anamnesis.tratamientosAnteriores',
      type: 'tags',
      label: 'Tratamientos anteriores',
      placeholder: 'Escribí un tratamiento y presioná Enter',
      clearable: true,
      span: 12,
    },
    {
      name: 'anamnesis.alergias',
      type: 'tags',
      label: 'Alergias',
      placeholder: 'Escribí una alergia y presioná Enter',
      clearable: true,
      span: 12,
    },
    {
      name: 'anamnesis.detalleAlergias',
      type: 'text',
      label: 'Detalle de alergias',
      placeholder: 'Especificá reacciones o gravedad...',
      span: 12,
      visibleWhen: (values) => values.anamnesis.alergias.length > 0,
    },
  ];
