import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { SesionFotoApiResponse } from '../../../shared/sesion-api-contract';
import { notifyHandler } from '../../../shared/notifyHandler';
import { uploadSesionFotoService } from '../services/upload-sesion-foto.service';
import type { UploadSesionFotoRequest } from '../services/upload-sesion-foto.service';

interface UploadSesionFotoVariables extends UploadSesionFotoRequest {
  pacienteId: string;
}

export function useUploadSesionFoto() {
  const queryClient = useQueryClient();

  return useMutation<
    SesionFotoApiResponse,
    Error,
    UploadSesionFotoVariables
  >({
    mutationFn: (variables) => uploadSesionFotoService(variables),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ['sesiones-paciente', variables.pacienteId],
      });
      notifyHandler({
        status: 'success',
        response: null,
        title: 'Foto agregada',
        message: 'La foto se guardó correctamente.',
      });
    },
    onError: (error) =>
      notifyHandler({
        status: 'error',
        error,
        title: 'No se pudo subir la foto',
        fallbackMessage: 'Ocurrió un error al guardar la foto.',
      }),
  });
}
