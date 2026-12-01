import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type {
  CreatePacienteApiRequest,
  CreatePacienteApiResponse,
  PacienteApiErrorResponse,
} from '../adapters/api-contract';
import { addPacienteService } from '../services/add-paciente.service';

export function useAddPaciente() {
  const queryClient = useQueryClient();

  return useMutation<
    CreatePacienteApiResponse,
    HttpError<PacienteApiErrorResponse>,
    CreatePacienteApiRequest
  >({
    mutationFn: addPacienteService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pacientes'] });
    },
  });
}
