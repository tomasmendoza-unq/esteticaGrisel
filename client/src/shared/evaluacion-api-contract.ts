export type FototipoFitzpatrick =
  | 'TIPO_I'
  | 'TIPO_II'
  | 'TIPO_III'
  | 'TIPO_IV'
  | 'TIPO_V'
  | 'TIPO_VI';

export type EscalaGlogau = 'GRADO_I' | 'GRADO_II' | 'GRADO_III' | 'GRADO_IV';

export type BiotipoCutaneo =
  | 'EUDERMICA'
  | 'SECA_ALIPICA'
  | 'SECA_DESHIDRATADA'
  | 'GRASA_SEBORREICA'
  | 'GRASA_DESHIDRATADA'
  | 'GRASA_ASFICTICA'
  | 'MIXTA'
  | 'SENSIBLE';

export type GradoAlteracion = 'SIN_ALTERACION' | 'LEVE' | 'MODERADO' | 'SEVERO';

export type GradoFlacidez = 'SIN_FLACIDEZ' | 'LEVE' | 'MODERADA' | 'SEVERA';

export type ZonaTratamiento =
  | 'FRENTE'
  | 'ENTRECEJO'
  | 'CONTORNO_OJOS'
  | 'POMULOS_MEJILLAS'
  | 'NARIZ'
  | 'SURCO_NASOGENIANO'
  | 'LABIOS_PERIBUCAL'
  | 'MENTON_OVALO'
  | 'CUELLO'
  | 'ESCOTE'
  | 'BRAZOS'
  | 'ABDOMEN'
  | 'FLANCOS'
  | 'ESPALDA'
  | 'GLUTEOS'
  | 'PIERNAS_MUSLOS';

export interface CreateEvaluacionApiRequest {
  fechaEvaluacion?: string;
  fototipo: FototipoFitzpatrick;
  escalaGlogau: EscalaGlogau;
  biotipoCutaneo: BiotipoCutaneo;
  gradoAlteracion: GradoAlteracion;
  detalleAlteracion?: string;
  gradoFlacidez: GradoFlacidez;
  zonasATratar: ZonaTratamiento[];
  observaciones?: string;
}

export interface EvaluacionApiResponse {
  id: string;
  pacienteId: string;
  fechaEvaluacion: string;
  fototipo: FototipoFitzpatrick;
  escalaGlogau: EscalaGlogau;
  biotipoCutaneo: BiotipoCutaneo;
  gradoAlteracion: GradoAlteracion;
  detalleAlteracion: string | null;
  gradoFlacidez: GradoFlacidez;
  zonasATratar: ZonaTratamiento[];
  observaciones: string | null;
}

export interface EvaluacionApiErrorResponse {
  message: string;
  detail?: string;
  status?: number;
  title?: string;
  errors?: Record<string, string>;
}
