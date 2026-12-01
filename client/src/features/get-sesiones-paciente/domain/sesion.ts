import type { SesionApiResponse } from '../adapters/api-contract';

export interface SesionFoto {
  id: string;
  url: string;
  etiqueta?: string;
  createdAt: string;
}

export type Sesion = Omit<
  SesionApiResponse,
  'productosAplicados' | 'sugerenciasDomiciliarias' | 'observaciones' | 'fotos'
> & {
  productosAplicados?: string;
  sugerenciasDomiciliarias?: string;
  observaciones?: string;
  fotos: SesionFoto[];
};
