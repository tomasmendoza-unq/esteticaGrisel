import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import type { PacienteFormValues } from '../types/paciente-form.types';
import { antecedentesMedicosFields } from './sections/antecedentes-medicos.fields';
import { condicionesClinicasFields } from './sections/condiciones-clinicas.fields';
import { datosPersonalesFields } from './sections/datos-personales.fields';
import { habitosYObservacionesFields } from './sections/habitos-y-observaciones.fields';

export const addPacienteForm: SimpleFormDefinition<PacienteFormValues> = {
  initialValues: {
    nombre: '',
    apellido: '',
    telefono: '',
    fechaNacimiento: null,
    email: '',
    ocupacion: '',
    domicilio: '',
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
      tratamientosAnteriores: [],
      diabetes: false,
      cancer: false,
      covid: false,
      secuelasCovid: '',
      embarazo: false,
      lactancia: false,
      marcapasos: false,
      enfermedadesHormonales: false,
      detalleEnfermedadesHormonales: '',
      anticonceptivos: false,
      tieneImplantes: false,
      detalleImplante: '',
      cirugias: [],
      tomaAlcohol: false,
      fuma: false,
      tomaSol: false,
    },
  },
  validate: {
    nombre: (value) => (!value.trim() ? 'El nombre es obligatorio' : null),
    apellido: (value) =>
      !value.trim() ? 'El apellido es obligatorio' : null,
    telefono: (value) =>
      !value.trim() ? 'El teléfono es obligatorio' : null,
    fechaNacimiento: (value) =>
      !value ? 'La fecha de nacimiento es obligatoria' : null,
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
  submitLabel: 'Guardar Paciente',
  cancelLabel: 'Cancelar',
  fields: [
    ...datosPersonalesFields,
    ...antecedentesMedicosFields,
    ...condicionesClinicasFields,
    ...habitosYObservacionesFields,
  ],
};
