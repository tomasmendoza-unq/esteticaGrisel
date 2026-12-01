import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type {
  CreateEvaluacionApiRequest,
  EvaluacionApiResponse,
} from '../adapters/api-contract';

export async function addEvaluacionService(
  pacienteId: string,
  request: CreateEvaluacionApiRequest,
): Promise<EvaluacionApiResponse> {
  const { data } = await http.post<EvaluacionApiResponse>(
    PACIENTES_URLS.EVALUACIONES(pacienteId),
    request,
  );
  return data;
}
