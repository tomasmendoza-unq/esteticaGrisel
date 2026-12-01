import { useQuery } from '@tanstack/react-query';
import { HttpError } from '@tomasmendoza-unq/http-client';
import type { PacienteDetail } from '../domain/paciente-detail';
import { getPacienteByIdService } from '../services/get-paciente-by-id.service';

export function useGetPacienteById(id?: string) {
  return useQuery<PacienteDetail, HttpError>({
    queryKey: ['pacientes', 'detail', id ?? ''],
    queryFn: () => getPacienteByIdService(id!),
    enabled: Boolean(id),
  });
}
