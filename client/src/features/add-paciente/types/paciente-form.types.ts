export interface AnamnesisFormValues {
    antecedentesMedicos: string[];
    tomaMedicacion: boolean;
    detalleMedicacion: string;
    alergias: string[];
    detalleAlergias: string;
    embarazoOLactancia: boolean;
    usaMarcapasosOProtesisMetalicas: boolean;
    observacionesGenerales: string;
}

export interface PacienteFormValues {
    nombre: string;
    apellido: string;
    dni: string;
    telefono: string;
    fechaNacimiento: string | null;
    email: string;
    ocupacion: string;
    profesionalTratante: string;
    anamnesis: AnamnesisFormValues;
}
