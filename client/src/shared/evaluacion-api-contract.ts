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
  | 'SECA_HIDRATADA'
  | 'SECA_ALIPICA'
  | 'SECA_DESHIDRATADA'
  | 'SEBORREICA_HIDRATADA'
  | 'SEBORREICA_DESHIDRATADA'
  | 'GRASA_SEBORREICA'
  | 'GRASA_DESHIDRATADA'
  | 'GRASA_ASFICTICA'
  | 'MIXTA'
  | 'SENSIBLE';

export type SensibilidadPiel = 'PIEL_SENSIBLE' | 'PIEL_SENSIBILIZADA';

export type LesionCutanea =
  | 'ACNE'
  | 'CICATRIZ_HIPERTROFICA'
  | 'CICATRIZ_ATROFICA'
  | 'CICATRIZ_QUELOIDE'
  | 'COMEDONES'
  | 'PAPULAS'
  | 'PUSTULAS'
  | 'MILIUM'
  | 'NODULOS'
  | 'NEVO'
  | 'DERMATITIS'
  | 'ULCERAS'
  | 'HIPERQUERATOSIS'
  | 'HIPOQUERATOSIS'
  | 'PSORIASIS'
  | 'VERRUGAS'
  | 'MELASMA'
  | 'ALOPECIA'
  | 'HIRSUTISMO'
  | 'VITILIGO'
  | 'DESCAMACIONES'
  | 'PETEQUIAS'
  | 'HEMATOMAS'
  | 'FLACIDEZ_TISULAR'
  | 'FLACIDEZ_MUSCULAR';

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
  lesionesPiel: LesionCutanea[];
  sensibilidadPiel?: SensibilidadPiel;
  objetivos: string[];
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
  lesionesPiel: LesionCutanea[] | null;
  sensibilidadPiel: SensibilidadPiel | null;
  objetivos: string[] | null;
}

export interface EvaluacionApiErrorResponse {
  message: string;
  detail?: string;
  status?: number;
  title?: string;
  errors?: Record<string, string>;
}
