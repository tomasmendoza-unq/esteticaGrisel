import type { SimpleFormField } from '../../../../shared/SimpleForm';
import type { PacienteFormValues } from '../../types/paciente-form.types';

export const condicionesClinicasFields: SimpleFormField<PacienteFormValues>[] =
  [
    {
      name: 'anamnesis.diabetes',
      type: 'switch',
      label: 'Diabetes',
      span: 4,
    },
    {
      name: 'anamnesis.cancer',
      type: 'switch',
      label: 'Cáncer',
      span: 4,
    },
    {
      name: 'anamnesis.covid',
      type: 'switch',
      label: 'COVID',
      span: 4,
      onFalse: ({ setFieldValue, clearFieldError }) => {
        setFieldValue('anamnesis.secuelasCovid', '');
        clearFieldError('anamnesis.secuelasCovid');
      },
    },
    {
      name: 'anamnesis.secuelasCovid',
      type: 'textarea',
      label: 'Secuelas de COVID',
      placeholder: 'Describí las secuelas si corresponde',
      span: 12,
      visibleWhen: (values) => values.anamnesis.covid,
    },
    {
      name: 'anamnesis.tomaMedicacion',
      type: 'switch',
      label: 'Toma medicación',
      span: 4,
    },
    {
      name: 'anamnesis.embarazo',
      type: 'switch',
      label: 'Embarazo',
      span: 4,
    },
    {
      name: 'anamnesis.lactancia',
      type: 'switch',
      label: 'Lactancia',
      span: 4,
    },
    {
      name: 'anamnesis.marcapasos',
      type: 'switch',
      label: 'Marcapasos',
      span: 4,
    },
    {
      name: 'anamnesis.usaMarcapasosOProtesisMetalicas',
      type: 'switch',
      label: 'Marcapasos / prótesis metálicas (dato anterior sin detalle)',
      span: 12,
      visibleWhen: (values) =>
        values.anamnesis.usaMarcapasosOProtesisMetalicas,
    },
    {
      name: 'anamnesis.enfermedadesHormonales',
      type: 'switch',
      label: 'Enfermedades hormonales',
      span: 4,
      onFalse: ({ setFieldValue, clearFieldError }) => {
        setFieldValue('anamnesis.detalleEnfermedadesHormonales', '');
        clearFieldError('anamnesis.detalleEnfermedadesHormonales');
      },
    },
    {
      name: 'anamnesis.detalleEnfermedadesHormonales',
      type: 'text',
      label: '¿Cuáles?',
      placeholder: 'Detallá las enfermedades hormonales',
      span: 12,
      visibleWhen: (values) => values.anamnesis.enfermedadesHormonales,
    },
    {
      name: 'anamnesis.anticonceptivos',
      type: 'switch',
      label: 'Anticonceptivos',
      span: 4,
    },
    {
      name: 'anamnesis.tieneImplantes',
      type: 'switch',
      label: 'Implantes',
      span: 4,
      onFalse: ({ setFieldValue, clearFieldError }) => {
        setFieldValue('anamnesis.detalleImplante', '');
        clearFieldError('anamnesis.detalleImplante');
      },
    },
    {
      name: 'anamnesis.detalleImplante',
      type: 'text',
      label: '¿Qué implante?',
      placeholder: 'Ej. implante dental, prótesis mamaria, placa metálica',
      required: true,
      span: 12,
      visibleWhen: (values) => values.anamnesis.tieneImplantes,
    },
  ];
