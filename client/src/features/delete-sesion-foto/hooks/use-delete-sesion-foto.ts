import { useMutation, useQueryClient } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type { SesionApiErrorResponse } from '../../../shared/sesion-api-contract';
import { notifyHandler } from '../../../shared/notifyHandler';
import { deleteSesionFotoService } from '../services/delete-sesion-foto.service';

interface DeleteSesionFotoVariables {
  pacienteId: string;
  sesionId: string;
  fotoId: string;
}

export function useDeleteSesionFoto() {
  const queryClient = useQueryClient();

  return useMutation<
    void,
    HttpError<SesionApiErrorResponse>,
    DeleteSesionFotoVariables
  >({
    mutationFn: ({ sesionId, fotoId }) =>
      deleteSesionFotoService(sesionId, fotoId),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ['sesiones-paciente', variables.pacienteId],
      });
      notifyHandler({
        status: 'success',
        response: null,
        title: 'Foto eliminada',
        message: 'La foto se eliminó correctamente.',
      });
    },
    onError: (error) =>
      notifyHandler({
        status: 'error',
        error,
        title: 'No se pudo eliminar la foto',
        fallbackMessage: 'Ocurrió un error al eliminar la foto.',
      }),
  });
}
