import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type {
  CreateEvaluacionApiRequest,
  EvaluacionApiErrorResponse,
  EvaluacionApiResponse,
} from '../adapters/api-contract';
import { addEvaluacionService } from '../services/add-evaluacion.service';

export function useAddEvaluacion(pacienteId: string) {
  const queryClient = useQueryClient();

  return useMutation<
    EvaluacionApiResponse,
    HttpError<EvaluacionApiErrorResponse>,
    CreateEvaluacionApiRequest
  >({
    mutationFn: (request) => addEvaluacionService(pacienteId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ['evaluaciones-paciente', pacienteId],
      }),
  });
}
