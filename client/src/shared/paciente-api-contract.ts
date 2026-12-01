export interface AnamnesisApiRequest {
  antecedentesMedicos: string[];
  tomaMedicacion: boolean;
  detalleMedicacion?: string;
  alergias: string[];
  detalleAlergias?: string;
  embarazoOLactancia: boolean;
  usaMarcapasosOProtesisMetalicas: boolean;
  observacionesGenerales?: string;
}

export interface PacienteApiResponse {
  id: string;
  nombreApellido: string;
  dni: string | null;
  fechaNacimiento: string | null;
  telefono: string;
  whatsappUrl: string;
  email: string | null;
  ocupacion: string | null;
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
  } | null;
  createdAt: string;
  updatedAt: string;
}
