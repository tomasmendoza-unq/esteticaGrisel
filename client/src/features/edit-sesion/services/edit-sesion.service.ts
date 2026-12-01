import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type {
  CreateSesionApiRequest,
  SesionApiResponse,
} from '../../add-sesion/adapters/api-contract';

export async function editSesionService(
  pacienteId: string,
  sesionId: string,
  request: CreateSesionApiRequest,
): Promise<SesionApiResponse> {
  const { data } = await http.put<SesionApiResponse>(
    PACIENTES_URLS.SESION(pacienteId, sesionId),
    request,
  );
  return data;
}
