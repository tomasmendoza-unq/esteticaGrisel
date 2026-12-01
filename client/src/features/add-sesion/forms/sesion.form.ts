import type { SimpleFormDefinition } from '../../../shared/SimpleForm';
import type { SesionFormValues } from '../types/sesion-form.types';

export function todayAsIsoDate(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

export function createSesionForm(
  initialValues: SesionFormValues = {
    fechaSesion: todayAsIsoDate(),
    procedimientosRealizados: '',
    productosAplicados: '',
    sugerenciasDomiciliarias: '',
    observaciones: '',
  },
): SimpleFormDefinition<SesionFormValues> {
  return {
    initialValues,
    validate: {
      fechaSesion: (value) => {
        if (!value) {
          return 'La fecha de la sesión es obligatoria';
        }
        return value > todayAsIsoDate()
          ? 'La fecha de la sesión no puede ser futura'
          : null;
      },
      procedimientosRealizados: (value) =>
        !value.trim() ? 'Los procedimientos realizados son obligatorios' : null,
    },
    submitLabel: 'Guardar sesión',
    cancelLabel: 'Cancelar',
    fields: [
      {
        name: 'fechaSesion',
        type: 'date',
        label: 'Fecha de la sesión',
        placeholder: 'DD/MM/AAAA',
        valueFormat: 'DD/MM/YYYY',
        maxDate: new Date(),
        required: true,
        section: 'Atención en gabinete',
      },
      {
        name: 'procedimientosRealizados',
        type: 'textarea',
        label: 'Procedimientos realizados',
        placeholder: 'Describí los procedimientos realizados durante la sesión...',
        minRows: 3,
        required: true,
        span: 12,
      },
      {
        name: 'productosAplicados',
        type: 'textarea',
        label: 'Productos aplicados en gabinete',
        placeholder: 'Productos utilizados durante el tratamiento...',
        minRows: 2,
        span: 12,
      },
      {
        name: 'sugerenciasDomiciliarias',
        type: 'textarea',
        label: 'Sugerencias de rutina domiciliaria',
        placeholder: 'Indicaciones para el cuidado en casa...',
        minRows: 2,
        span: 12,
      },
      {
        name: 'observaciones',
        type: 'textarea',
        label: 'Observaciones',
        placeholder: 'Tolerancia, evolución u otras notas clínicas...',
        minRows: 2,
        span: 12,
      },
    ],
  };
}
