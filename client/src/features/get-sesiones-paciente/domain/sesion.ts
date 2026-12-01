import type { SesionApiResponse } from '../adapters/api-contract';

export type Sesion = Omit<
  SesionApiResponse,
  'productosAplicados' | 'sugerenciasDomiciliarias' | 'observaciones'
> & {
  productosAplicados?: string;
  sugerenciasDomiciliarias?: string;
  observaciones?: string;
};
