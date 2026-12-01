import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type {
  CreateSesionApiRequest,
  SesionApiErrorResponse,
  SesionApiResponse,
} from '../adapters/api-contract';
import { addSesionService } from '../services/add-sesion.service';

export function useAddSesion(pacienteId: string) {
  const queryClient = useQueryClient();

  return useMutation<
    SesionApiResponse,
    HttpError<SesionApiErrorResponse>,
    CreateSesionApiRequest
  >({
    mutationFn: (request) => addSesionService(pacienteId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ['sesiones-paciente', pacienteId],
      }),
  });
}
