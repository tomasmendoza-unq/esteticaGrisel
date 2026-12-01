import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type { SesionApiResponse } from '../adapters/api-contract';
import { toSesionList } from '../adapters/response/sesion.adapter';
import type { Sesion } from '../domain/sesion';

export async function getSesionesService(
  pacienteId: string,
): Promise<Sesion[]> {
  const { data } = await http.get<SesionApiResponse[]>(
    PACIENTES_URLS.SESIONES(pacienteId),
  );
  return toSesionList(data);
}
