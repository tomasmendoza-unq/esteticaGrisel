import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type {
  CreateSesionApiRequest,
  SesionApiResponse,
} from '../adapters/api-contract';

export async function addSesionService(
  pacienteId: string,
  request: CreateSesionApiRequest,
): Promise<SesionApiResponse> {
  const { data } = await http.post<SesionApiResponse>(
    PACIENTES_URLS.SESIONES(pacienteId),
    request,
  );
  return data;
}
