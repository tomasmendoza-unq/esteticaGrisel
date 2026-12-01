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
      dni: (value) =>
        value.trim() && !/^[0-9]{1,8}$/.test(value.trim())
          ? 'El DNI debe contener solo números y tener como máximo 8 dígitos.'
          : null,
      telefono: (value) =>
        value.trim().length < 6 ? 'Ingresá un teléfono válido' : null,
      email: (value) =>
        value.trim() && !/^\S+@\S+\.\S+$/.test(value.trim())
          ? 'Ingresá un correo electrónico válido'
          : null,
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
        name: 'dni',
        type: 'text',
        label: 'DNI',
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
        name: 'anamnesis.tomaMedicacion',
        type: 'switch',
        label: 'Toma medicación',
        span: 4,
      },
      {
        name: 'anamnesis.embarazoOLactancia',
        type: 'switch',
        label: 'Embarazo o lactancia',
        span: 4,
      },
      {
        name: 'anamnesis.usaMarcapasosOProtesisMetalicas',
        type: 'switch',
        label: 'Marcapasos / Prótesis metálicas',
        span: 4,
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
