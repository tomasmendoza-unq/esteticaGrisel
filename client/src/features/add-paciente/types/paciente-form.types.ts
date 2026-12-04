export interface AnamnesisFormValues {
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

export interface PacienteFormValues {
    nombre: string;
    apellido: string;
    telefono: string;
    fechaNacimiento: string | null;
    email: string;
    ocupacion: string;
    domicilio: string;
    profesionalTratante: string;
    anamnesis: AnamnesisFormValues;
}
