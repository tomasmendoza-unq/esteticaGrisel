import type {
    AnamnesisApiRequest,
    PacienteApiResponse,
} from "../../../shared/paciente-api-contract";

export interface CreatePacienteApiRequest {
    nombre: string;
    apellido: string;
    telefono: string;
    fechaNacimiento: string;
    email?: string;
    ocupacion?: string;
    domicilio?: string;
    profesionalTratante?: string;
    anamnesis: AnamnesisApiRequest;
}

export type CreatePacienteApiResponse = PacienteApiResponse;

export interface PacienteApiErrorResponse {
    message: string;
    detail?: string;
    title?: string;
    status?: number;
    errors?: Record<string, string>;
}
