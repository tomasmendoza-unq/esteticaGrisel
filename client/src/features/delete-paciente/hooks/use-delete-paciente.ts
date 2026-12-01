import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import { deletePacienteService } from '../services/delete-paciente.service';

export function useDeletePaciente() {
  const queryClient = useQueryClient();

  return useMutation<void, HttpError, string>({
    mutationFn: (id) => deletePacienteService(id),
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['pacientes', 'list'] });
      queryClient.removeQueries({ queryKey: ['pacientes', 'detail', deletedId] });
    },
  });
}
