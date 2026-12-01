import type { CreateSesionApiRequest } from '../api-contract';
import type { SesionFormValues } from '../../types/sesion-form.types';

export function toCreateSesionApiRequest(
  values: SesionFormValues,
): CreateSesionApiRequest {
  const fechaSesion = values.fechaSesion;
  const procedimientosRealizados = values.procedimientosRealizados.trim();

  if (!fechaSesion) {
    throw new Error('La fecha de la sesión es obligatoria');
  }
  if (!procedimientosRealizados) {
    throw new Error('Los procedimientos realizados son obligatorios');
  }

  const productosAplicados = values.productosAplicados.trim();
  const sugerenciasDomiciliarias = values.sugerenciasDomiciliarias.trim();
  const observaciones = values.observaciones.trim();

  return {
    fechaSesion,
    procedimientosRealizados,
    ...(productosAplicados ? { productosAplicados } : {}),
    ...(sugerenciasDomiciliarias ? { sugerenciasDomiciliarias } : {}),
    ...(observaciones ? { observaciones } : {}),
  };
}
