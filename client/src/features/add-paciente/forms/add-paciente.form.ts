import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import type { PacienteFormValues } from '../types/paciente-form.types';

export const addPacienteForm: SimpleFormDefinition<PacienteFormValues> = {
  initialValues: {
    nombre: '',
    apellido: '',
    dni: '',
    telefono: '',
    fechaNacimiento: null,
    email: '',
    ocupacion: '',
    profesionalTratante: '',
    anamnesis: {
      antecedentesMedicos: [],
      tomaMedicacion: false,
      detalleMedicacion: '',
      alergias: [],
      detalleAlergias: '',
      embarazoOLactancia: false,
      usaMarcapasosOProtesisMetalicas: false,
      observacionesGenerales: '',
    },
  },
  validate: {
    nombre: (value) => (!value.trim() ? 'El nombre es obligatorio' : null),
    apellido: (value) =>
      !value.trim() ? 'El apellido es obligatorio' : null,
    dni: (value) => (!value.trim() ? 'El DNI es obligatorio' : null),
    telefono: (value) =>
      !value.trim() ? 'El teléfono es obligatorio' : null,
    fechaNacimiento: (value) =>
      !value ? 'La fecha de nacimiento es obligatoria' : null,
    email: (value) =>
      !/^\S+@\S+\.\S+$/.test(value.trim())
        ? 'Ingresá un correo electrónico válido'
        : null,
  },
  submitLabel: 'Guardar Paciente',
  cancelLabel: 'Cancelar',
  fields: [
    {
      name: 'nombre',
      type: 'text',
      label: 'Nombre',
      placeholder: 'Ej. María',
      section: 'Datos Personales',
      required: true,
    },
    {
      name: 'apellido',
      type: 'text',
      label: 'Apellido',
      placeholder: 'Ej. Gómez',
      required: true,
    },
    {
      name: 'dni',
      type: 'text',
      label: 'DNI',
      placeholder: 'Ej. 35123456',
      required: true,
    },
    {
      name: 'fechaNacimiento',
      type: 'date',
      label: 'Fecha de Nacimiento',
      placeholder: 'DD/MM/AAAA',
      valueFormat: 'DD/MM/YYYY',
      maxDate: new Date(),
      required: true,
    },
    {
      name: 'telefono',
      type: 'text',
      label: 'Teléfono / WhatsApp',
      placeholder: 'Ej. 1123456789',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'paciente@email.com',
      required: true,
    },
    {
      name: 'ocupacion',
      type: 'text',
      label: 'Ocupación',
      placeholder: 'Ej. Docente',
    },
    {
      name: 'profesionalTratante',
      type: 'text',
      label: 'Profesional tratante',
      placeholder: 'Ej. Dra. Grisel',
    },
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
  ],
};
