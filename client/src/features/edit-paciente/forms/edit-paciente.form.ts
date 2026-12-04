import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import type { EditPacienteFormValues } from '../types/edit-paciente.types';

export function createEditPacienteForm(
  initialValues: EditPacienteFormValues,
): SimpleFormDefinition<EditPacienteFormValues> {
  return {
    initialValues,
    validate: {
      nombre: (value) =>
        value.trim().length < 2 ? 'El nombre es obligatorio' : null,
      apellido: (value) =>
        value.trim().length < 2 ? 'El apellido es obligatorio' : null,
      telefono: (value) =>
        value.trim().length < 6 ? 'Ingresá un teléfono válido' : null,
      email: (value) =>
        value.trim() && !/^\S+@\S+\.\S+$/.test(value.trim())
          ? 'Ingresá un correo electrónico válido'
          : null,
      anamnesis: {
        detalleImplante: (value, values) =>
          values.anamnesis.tieneImplantes && !value.trim()
            ? 'Indicá qué implante tiene'
            : null,
      },
    },
    submitLabel: 'Guardar cambios',
    cancelLabel: 'Cancelar',
    fields: [
      {
        name: 'nombre',
        type: 'text',
        label: 'Nombre',
        section: 'Datos personales',
        required: true,
      },
      {
        name: 'apellido',
        type: 'text',
        label: 'Apellido',
        required: true,
      },
      {
        name: 'telefono',
        type: 'text',
        label: 'Teléfono / WhatsApp',
        required: true,
      },
      {
        name: 'fechaNacimiento',
        type: 'date',
        label: 'Fecha de nacimiento',
        valueFormat: 'DD/MM/YYYY',
      },
      {
        name: 'email',
        type: 'email',
        label: 'Email',
      },
      {
        name: 'ocupacion',
        type: 'text',
        label: 'Ocupación',
      },
      {
        name: 'domicilio',
        type: 'text',
        label: 'Domicilio',
      },
      {
        name: 'profesionalTratante',
        type: 'text',
        label: 'Profesional tratante',
      },
      {
        name: 'anamnesis.antecedentesMedicos',
        type: 'tags',
        label: 'Antecedentes médicos',
        section: 'Ficha de anamnesis',
        placeholder: 'Escribí un antecedente y presioná Enter',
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
        span: 12,
        visibleWhen: (values) => values.anamnesis.alergias.length > 0,
      },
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
        placeholder: 'Indicá fármacos y dosis',
        span: 12,
        visibleWhen: (values) => values.anamnesis.tomaMedicacion,
      },
      {
        name: 'anamnesis.observacionesGenerales',
        type: 'textarea',
        label: 'Observaciones generales',
        span: 12,
      },
    ],
  };
}
