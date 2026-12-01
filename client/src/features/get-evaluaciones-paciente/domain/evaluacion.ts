import type {
  BiotipoCutaneo,
  EscalaGlogau,
  EvaluacionApiResponse,
  FototipoFitzpatrick,
  GradoAlteracion,
  GradoFlacidez,
  ZonaTratamiento,
} from '../../../shared/evaluacion-api-contract';

export type {
  BiotipoCutaneo,
  EscalaGlogau,
  FototipoFitzpatrick,
  GradoAlteracion,
  GradoFlacidez,
  ZonaTratamiento,
};

export interface EvaluacionCosmetologica {
  id: string;
  pacienteId: string;
  fechaEvaluacion: string;
  fototipo: FototipoFitzpatrick;
  escalaGlogau: EscalaGlogau;
  biotipoCutaneo: BiotipoCutaneo;
  gradoAlteracion: GradoAlteracion;
  detalleAlteracion?: string;
  gradoFlacidez: GradoFlacidez;
  zonasATratar: ZonaTratamiento[];
  observaciones?: string;
}

export interface EvaluacionOption<TValue extends string = string> {
  value: TValue;
  label: string;
}

export interface EvaluacionOptionGroup<TValue extends string = string> {
  label: string;
  options: readonly EvaluacionOption<TValue>[];
}

export const FOTOTIPO_OPTIONS: readonly EvaluacionOption<FototipoFitzpatrick>[] = [
  { value: 'TIPO_I', label: 'Tipo I' },
  { value: 'TIPO_II', label: 'Tipo II' },
  { value: 'TIPO_III', label: 'Tipo III' },
  { value: 'TIPO_IV', label: 'Tipo IV' },
  { value: 'TIPO_V', label: 'Tipo V' },
  { value: 'TIPO_VI', label: 'Tipo VI' },
];

export const FOTOTIPO_DESCRIPTIONS: Record<FototipoFitzpatrick, string> = {
  TIPO_I: 'Piel muy clara; siempre se quema y nunca se broncea.',
  TIPO_II: 'Piel clara; se quema fácilmente y se broncea mínimamente.',
  TIPO_III: 'Piel intermedia; se quema moderadamente y se broncea gradualmente.',
  TIPO_IV: 'Piel mate u oliva; se quema mínimamente y se broncea con facilidad.',
  TIPO_V: 'Piel morena; rara vez se quema y se broncea intensamente.',
  TIPO_VI: 'Piel oscura; nunca se quema.',
};

export const FOTOTIPO_LABELS: Record<FototipoFitzpatrick, string> = {
  TIPO_I: 'Tipo I',
  TIPO_II: 'Tipo II',
  TIPO_III: 'Tipo III',
  TIPO_IV: 'Tipo IV',
  TIPO_V: 'Tipo V',
  TIPO_VI: 'Tipo VI',
};

export const GLOGAU_OPTIONS: readonly EvaluacionOption<EscalaGlogau>[] = [
  { value: 'GRADO_I', label: 'I' },
  { value: 'GRADO_II', label: 'II' },
  { value: 'GRADO_III', label: 'III' },
  { value: 'GRADO_IV', label: 'IV' },
];

export const GLOGAU_DESCRIPTIONS: Record<EscalaGlogau, string> = {
  GRADO_I: 'Leve: sin arrugas y cambios pigmentarios mínimos.',
  GRADO_II: 'Moderado: arrugas dinámicas al gesticular.',
  GRADO_III: 'Avanzado: arrugas visibles en reposo y discromías.',
  GRADO_IV: 'Severo: arrugas generalizadas en reposo y piel engrosada.',
};

export const GLOGAU_LABELS: Record<EscalaGlogau, string> = {
  GRADO_I: 'Grado I — Leve',
  GRADO_II: 'Grado II — Moderado',
  GRADO_III: 'Grado III — Avanzado',
  GRADO_IV: 'Grado IV — Severo',
};

export const BIOTIPO_OPTIONS: readonly EvaluacionOption<BiotipoCutaneo>[] = [
  { value: 'EUDERMICA', label: 'Normal / Eudérmica' },
  { value: 'SECA_ALIPICA', label: 'Seca alípica' },
  { value: 'SECA_DESHIDRATADA', label: 'Seca deshidratada' },
  { value: 'GRASA_SEBORREICA', label: 'Grasa seborreica' },
  { value: 'GRASA_DESHIDRATADA', label: 'Grasa deshidratada' },
  { value: 'GRASA_ASFICTICA', label: 'Grasa asfíctica' },
  { value: 'MIXTA', label: 'Mixta' },
  { value: 'SENSIBLE', label: 'Sensible / Reactiva' },
];

export const BIOTIPO_LABELS: Record<BiotipoCutaneo, string> = {
  EUDERMICA: 'Normal / Eudérmica',
  SECA_ALIPICA: 'Seca alípica',
  SECA_DESHIDRATADA: 'Seca deshidratada',
  GRASA_SEBORREICA: 'Grasa seborreica',
  GRASA_DESHIDRATADA: 'Grasa deshidratada',
  GRASA_ASFICTICA: 'Grasa asfíctica',
  MIXTA: 'Mixta',
  SENSIBLE: 'Sensible / Reactiva',
};

export const ALTERACION_OPTIONS: readonly EvaluacionOption<GradoAlteracion>[] = [
  { value: 'SIN_ALTERACION', label: 'Sin alteración' },
  { value: 'LEVE', label: 'Leve' },
  { value: 'MODERADO', label: 'Moderado' },
  { value: 'SEVERO', label: 'Severo' },
];

export const ALTERACION_LABELS: Record<GradoAlteracion, string> = {
  SIN_ALTERACION: 'Sin alteración',
  LEVE: 'Leve',
  MODERADO: 'Moderado',
  SEVERO: 'Severo',
};

export const FLACIDEZ_OPTIONS: readonly EvaluacionOption<GradoFlacidez>[] = [
  { value: 'SIN_FLACIDEZ', label: 'Sin flacidez' },
  { value: 'LEVE', label: 'Leve' },
  { value: 'MODERADA', label: 'Moderada' },
  { value: 'SEVERA', label: 'Severa' },
];

export const FLACIDEZ_LABELS: Record<GradoFlacidez, string> = {
  SIN_FLACIDEZ: 'Sin flacidez',
  LEVE: 'Leve',
  MODERADA: 'Moderada',
  SEVERA: 'Severa',
};

export const ZONA_GROUPS: readonly EvaluacionOptionGroup<ZonaTratamiento>[] = [
  {
    label: 'Zonas faciales',
    options: [
      { value: 'FRENTE', label: 'Frente' },
      { value: 'ENTRECEJO', label: 'Entrecejo' },
      { value: 'CONTORNO_OJOS', label: 'Contorno de ojos' },
      { value: 'POMULOS_MEJILLAS', label: 'Pómulos y mejillas' },
      { value: 'NARIZ', label: 'Nariz' },
      { value: 'SURCO_NASOGENIANO', label: 'Surco nasogeniano' },
      { value: 'LABIOS_PERIBUCAL', label: 'Labios y zona peribucal' },
      { value: 'MENTON_OVALO', label: 'Mentón y óvalo facial' },
      { value: 'CUELLO', label: 'Cuello' },
      { value: 'ESCOTE', label: 'Escote' },
    ],
  },
  {
    label: 'Zonas corporales',
    options: [
      { value: 'BRAZOS', label: 'Brazos' },
      { value: 'ABDOMEN', label: 'Abdomen' },
      { value: 'FLANCOS', label: 'Flancos' },
      { value: 'ESPALDA', label: 'Espalda' },
      { value: 'GLUTEOS', label: 'Glúteos' },
      { value: 'PIERNAS_MUSLOS', label: 'Piernas y muslos' },
    ],
  },
];

export const ZONA_LABELS: Record<ZonaTratamiento, string> = {
  FRENTE: 'Frente',
  ENTRECEJO: 'Entrecejo',
  CONTORNO_OJOS: 'Contorno de ojos',
  POMULOS_MEJILLAS: 'Pómulos y mejillas',
  NARIZ: 'Nariz',
  SURCO_NASOGENIANO: 'Surco nasogeniano',
  LABIOS_PERIBUCAL: 'Labios y zona peribucal',
  MENTON_OVALO: 'Mentón y óvalo facial',
  CUELLO: 'Cuello',
  ESCOTE: 'Escote',
  BRAZOS: 'Brazos',
  ABDOMEN: 'Abdomen',
  FLANCOS: 'Flancos',
  ESPALDA: 'Espalda',
  GLUTEOS: 'Glúteos',
  PIERNAS_MUSLOS: 'Piernas y muslos',
};

export function toEvaluacionDomain(
  dto: EvaluacionApiResponse,
): EvaluacionCosmetologica {
  return {
    id: dto.id,
    pacienteId: dto.pacienteId,
    fechaEvaluacion: dto.fechaEvaluacion,
    fototipo: dto.fototipo,
    escalaGlogau: dto.escalaGlogau,
    biotipoCutaneo: dto.biotipoCutaneo,
    gradoAlteracion: dto.gradoAlteracion,
    detalleAlteracion: dto.detalleAlteracion ?? undefined,
    gradoFlacidez: dto.gradoFlacidez,
    zonasATratar: dto.zonasATratar,
    observaciones: dto.observaciones ?? undefined,
  };
}

export function toEvaluacionList(
  dtos: EvaluacionApiResponse[],
): EvaluacionCosmetologica[] {
  return dtos.map(toEvaluacionDomain);
}
