import type { SimpleFormField } from '../../../../shared/SimpleForm';
import type { PacienteFormValues } from '../../types/paciente-form.types';

export const datosPersonalesFields: SimpleFormField<PacienteFormValues>[] = [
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
    name: 'domicilio',
    type: 'text',
    label: 'Domicilio',
    placeholder: 'Calle, número, localidad',
  },
  {
    name: 'profesionalTratante',
    type: 'text',
    label: 'Profesional tratante',
    placeholder: 'Ej. Dra. Grisel',
  },
];
