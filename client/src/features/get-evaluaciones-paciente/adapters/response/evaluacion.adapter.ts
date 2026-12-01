import type { EvaluacionApiResponse } from '../api-contract';
import {
  toEvaluacionDomain,
  toEvaluacionList,
  type EvaluacionCosmetologica,
} from '../../domain/evaluacion';

export { toEvaluacionDomain, toEvaluacionList };
export type { EvaluacionCosmetologica };

export type EvaluacionListApiDto = EvaluacionApiResponse;
