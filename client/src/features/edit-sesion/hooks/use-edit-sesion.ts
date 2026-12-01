import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type {
  CreateSesionApiRequest,
  SesionApiErrorResponse,
  SesionApiResponse,
} from '../../add-sesion/adapters/api-contract';
import { editSesionService } from '../services/edit-sesion.service';

interface EditSesionInput {
  sesionId: string;
  request: CreateSesionApiRequest;
}

export function useEditSesion(pacienteId: string) {
  const queryClient = useQueryClient();

  return useMutation<
    SesionApiResponse,
    HttpError<SesionApiErrorResponse>,
    EditSesionInput
  >({
    mutationFn: ({ sesionId, request }) =>
      editSesionService(pacienteId, sesionId, request),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ['sesiones-paciente', pacienteId],
      }),
  });
}
