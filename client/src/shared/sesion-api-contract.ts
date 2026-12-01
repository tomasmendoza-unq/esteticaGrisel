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
  fotos: SesionFotoApiResponse[];
}

export interface SesionFotoApiResponse {
  id: string;
  url: string;
  etiqueta: string | null;
  createdAt: string;
}

export interface SesionApiErrorResponse {
  message: string;
  detail?: string;
  status?: number;
  title?: string;
  errors?: Record<string, string>;
}
