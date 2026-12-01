export interface CreateSesionApiRequest {
  fechaSesion: string;
  procedimientosRealizados: string;
  productosAplicados?: string;
  sugerenciasDomiciliarias?: string;
  observaciones?: string;
}

export interface SesionApiResponse {
  id: string;
  pacienteId: string;
  fechaSesion: string;
  procedimientosRealizados: string;
  productosAplicados: string | null;
  sugerenciasDomiciliarias: string | null;
  observaciones: string | null;
}

export interface SesionApiErrorResponse {
  message: string;
  detail?: string;
  status?: number;
  title?: string;
  errors?: Record<string, string>;
}
