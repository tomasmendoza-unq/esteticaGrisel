export interface AnamnesisApiRequest {
  antecedentesMedicos: string[];
  tomaMedicacion: boolean;
  detalleMedicacion?: string;
  alergias: string[];
  detalleAlergias?: string;
  embarazoOLactancia: boolean;
  usaMarcapasosOProtesisMetalicas: boolean;
  observacionesGenerales?: string;
  tratamientosAnteriores: string[];
  diabetes: boolean;
  cancer: boolean;
  covid: boolean;
  secuelasCovid?: string;
  embarazo: boolean;
  lactancia: boolean;
  marcapasos: boolean;
  enfermedadesHormonales: boolean;
  detalleEnfermedadesHormonales?: string;
  anticonceptivos: boolean;
  tieneImplantes: boolean;
  detalleImplante: string | null;
  cirugias: string[];
  tomaAlcohol: boolean;
  fuma: boolean;
  tomaSol: boolean;
}

export interface PacienteApiResponse {
  id: string;
  nombreApellido: string;
  fechaNacimiento: string | null;
  telefono: string;
  whatsappUrl: string;
  email: string | null;
  ocupacion: string | null;
  domicilio: string | null;
  profesionalTratante: string | null;
  anamnesis: {
    antecedentesMedicos: string[] | null;
    tomaMedicacion: boolean | null;
    detalleMedicacion: string | null;
    alergias: string[] | null;
    detalleAlergias: string | null;
    embarazoOLactancia: boolean | null;
    usaMarcapasosOProtesisMetalicas: boolean | null;
    observacionesGenerales: string | null;
    tratamientosAnteriores: string[] | null;
    diabetes: boolean | null;
    cancer: boolean | null;
    covid: boolean | null;
    secuelasCovid: string | null;
    embarazo: boolean | null;
    lactancia: boolean | null;
    marcapasos: boolean | null;
    enfermedadesHormonales: boolean | null;
    detalleEnfermedadesHormonales: string | null;
    anticonceptivos: boolean | null;
    tieneImplantes: boolean | null;
    detalleImplante: string | null;
    cirugias: string[] | null;
    tomaAlcohol: boolean | null;
    fuma: boolean | null;
    tomaSol: boolean | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}
