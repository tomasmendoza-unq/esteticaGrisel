import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';

export async function deleteSesionFotoService(
  sesionId: string,
  fotoId: string,
): Promise<void> {
  await http.delete(PACIENTES_URLS.SESION_FOTO(sesionId, fotoId));
}
