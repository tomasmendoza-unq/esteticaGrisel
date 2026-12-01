import { useQuery } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type { EvaluacionApiErrorResponse } from '../adapters/api-contract';
import type { EvaluacionCosmetologica } from '../domain/evaluacion';
import { getEvaluacionesService } from '../services/get-evaluaciones.service';

export function useGetEvaluacionesPaciente(pacienteId: string) {
  return useQuery<
    EvaluacionCosmetologica[],
    HttpError<EvaluacionApiErrorResponse>
  >({
    queryKey: ['evaluaciones-paciente', pacienteId],
    queryFn: () => getEvaluacionesService(pacienteId),
    enabled: Boolean(pacienteId),
  });
}
