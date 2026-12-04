import type {
  BiotipoCutaneo,
  EscalaGlogau,
  FototipoFitzpatrick,
  GradoAlteracion,
  GradoFlacidez,
  LesionCutanea,
  SensibilidadPiel,
  ZonaTratamiento,
} from '../../get-evaluaciones-paciente/domain/evaluacion';

export interface EvaluacionFormValues {
  fechaEvaluacion: string | null;
  fototipo: FototipoFitzpatrick | '';
  escalaGlogau: EscalaGlogau | '';
  biotipoCutaneo: BiotipoCutaneo | '';
  gradoAlteracion: GradoAlteracion | '';
  detalleAlteracion: string;
  gradoFlacidez: GradoFlacidez | '';
  zonasATratar: ZonaTratamiento[];
  observaciones: string;
  lesionesPiel: LesionCutanea[];
  sensibilidadPiel: SensibilidadPiel | '';
  objetivos: string[];
}
