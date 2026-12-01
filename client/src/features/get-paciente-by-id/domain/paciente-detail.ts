export interface PacienteAnamnesisDetail {
    antecedentesMedicos: string[];
    tomaMedicacion: boolean;
    detalleMedicacion?: string;
    alergias: string[];
    detalleAlergias?: string;
    embarazoOLactancia: boolean;
    usaMarcapasosOProtesisMetalicas: boolean;
    observacionesGenerales?: string;
}

export interface PacienteDetail {
    id: string;
    nombre: string;
    apellido: string;
    nombreCompleto: string;
    dni?: string;
    telefono: string;
    whatsappUrl: string;
    email?: string;
    fechaNacimiento?: string;
    ocupacion?: string;
    profesionalTratante?: string;
    anamnesis: PacienteAnamnesisDetail;
}
