import type {
  AnamnesisApiRequest,
  PacienteApiResponse,
} from '../../../shared/paciente-api-contract';

export interface UpdatePacienteApiRequest {
  nombre: string;
  apellido: string;
  dni?: string;
  telefono: string;
  email?: string;
  fechaNacimiento?: string;
  ocupacion?: string;
  profesionalTratante?: string;
  anamnesis: AnamnesisApiRequest;
}

export type UpdatePacienteApiResponse = PacienteApiResponse;
