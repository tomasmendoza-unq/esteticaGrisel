import type { SesionApiResponse } from '../api-contract';
import type { Sesion } from '../../domain/sesion';

export function toSesionDomain(dto: SesionApiResponse): Sesion {
  return {
    id: dto.id,
    pacienteId: dto.pacienteId,
    fechaSesion: dto.fechaSesion,
    procedimientosRealizados: dto.procedimientosRealizados,
    productosAplicados: dto.productosAplicados ?? undefined,
    sugerenciasDomiciliarias: dto.sugerenciasDomiciliarias ?? undefined,
    observaciones: dto.observaciones ?? undefined,
  };
}

export function toSesionList(dtos: SesionApiResponse[]): Sesion[] {
  return dtos.map(toSesionDomain);
}
