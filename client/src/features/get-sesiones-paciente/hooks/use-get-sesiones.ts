import { useQuery } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type { SesionApiErrorResponse } from '../adapters/api-contract';
import type { Sesion } from '../domain/sesion';
import { getSesionesService } from '../services/get-sesiones.service';

export function useGetSesionesPaciente(pacienteId: string) {
  return useQuery<Sesion[], HttpError<SesionApiErrorResponse>>({
    queryKey: ['sesiones-paciente', pacienteId],
    queryFn: () => getSesionesService(pacienteId),
    enabled: Boolean(pacienteId),
  });
}
