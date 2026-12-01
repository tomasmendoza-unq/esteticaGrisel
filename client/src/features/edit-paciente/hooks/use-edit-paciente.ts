import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type {
  UpdatePacienteApiRequest,
  UpdatePacienteApiResponse,
} from '../adapters/api-contract';
import { editPacienteService } from '../services/edit-paciente.service';

export function useEditPaciente() {
  const queryClient = useQueryClient();

  return useMutation<
    UpdatePacienteApiResponse,
    HttpError,
    { id: string; request: UpdatePacienteApiRequest }
  >({
    mutationFn: ({ id, request }) => editPacienteService(id, request),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['pacientes', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['pacientes', 'detail', id] });
    },
  });
}
