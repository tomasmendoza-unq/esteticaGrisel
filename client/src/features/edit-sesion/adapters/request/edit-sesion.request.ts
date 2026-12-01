import type { CreateSesionApiRequest } from '../../../add-sesion/adapters/api-contract';
import { toCreateSesionApiRequest } from '../../../add-sesion/adapters/request/sesion.request';
import type { SesionFormValues } from '../../../add-sesion/types/sesion-form.types';

export function toEditSesionApiRequest(
  values: SesionFormValues,
): CreateSesionApiRequest {
  return toCreateSesionApiRequest(values);
}
