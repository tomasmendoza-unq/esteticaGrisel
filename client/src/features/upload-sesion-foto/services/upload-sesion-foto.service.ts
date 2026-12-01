import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type { SesionFotoApiResponse } from '../../../shared/sesion-api-contract';
import { convertImageToWebP } from '../../../shared/utils/image-to-webp';

export interface UploadSesionFotoRequest {
  sesionId: string;
  file: File;
  etiqueta?: string;
}

export async function uploadSesionFotoService({
  sesionId,
  file,
  etiqueta,
}: UploadSesionFotoRequest): Promise<SesionFotoApiResponse> {
  const webpFile = await convertImageToWebP(file);
  const formData = new FormData();
  formData.append('file', webpFile);
  if (etiqueta) {
    formData.append('etiqueta', etiqueta);
  }

  const { data } = await http.post<SesionFotoApiResponse>(
    PACIENTES_URLS.SESION_FOTOS(sesionId),
    formData,
  );
  return data;
}
