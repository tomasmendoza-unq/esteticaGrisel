export interface EditPacienteAnamnesisForm {
  antecedentesMedicos: string[];
  tomaMedicacion: boolean;
  detalleMedicacion: string;
  alergias: string[];
  detalleAlergias: string;
  embarazoOLactancia: boolean;
  usaMarcapasosOProtesisMetalicas: boolean;
  observacionesGenerales: string;
}

export interface EditPacienteFormValues {
  nombre: string;
  apellido: string;
  dni: string;
  telefono: string;
  email: string;
  fechaNacimiento: string | null;
  ocupacion: string;
  profesionalTratante: string;
  anamnesis: EditPacienteAnamnesisForm;
}
