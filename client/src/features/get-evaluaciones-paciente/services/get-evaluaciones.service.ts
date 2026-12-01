import http from '../../../core/server/http-client';
import { PACIENTES_URLS } from '../../../core/server/urls/pacientes';
import type { EvaluacionApiResponse } from '../adapters/api-contract';
import {
  toEvaluacionList,
  type EvaluacionCosmetologica,
} from '../adapters/response/evaluacion.adapter';

export async function getEvaluacionesService(
  pacienteId: string,
): Promise<EvaluacionCosmetologica[]> {
  const { data } = await http.get<EvaluacionApiResponse[]>(
    PACIENTES_URLS.EVALUACIONES(pacienteId),
  );
  return toEvaluacionList(data);
}
