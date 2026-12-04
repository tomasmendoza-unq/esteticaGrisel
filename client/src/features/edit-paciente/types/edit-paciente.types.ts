export interface EditPacienteAnamnesisForm {
  antecedentesMedicos: string[];
  tomaMedicacion: boolean;
  detalleMedicacion: string;
  alergias: string[];
  detalleAlergias: string;
  embarazoOLactancia: boolean;
  usaMarcapasosOProtesisMetalicas: boolean;
  observacionesGenerales: string;
  tratamientosAnteriores: string[];
  diabetes: boolean;
  cancer: boolean;
  covid: boolean;
  secuelasCovid: string;
  embarazo: boolean;
  lactancia: boolean;
  marcapasos: boolean;
  enfermedadesHormonales: boolean;
  detalleEnfermedadesHormonales: string;
  anticonceptivos: boolean;
  tieneImplantes: boolean;
  detalleImplante: string;
  cirugias: string[];
  tomaAlcohol: boolean;
  fuma: boolean;
  tomaSol: boolean;
}

export interface EditPacienteFormValues {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  fechaNacimiento: string | null;
  ocupacion: string;
  domicilio: string;
  profesionalTratante: string;
  anamnesis: EditPacienteAnamnesisForm;
}
