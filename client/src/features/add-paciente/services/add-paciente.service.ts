import http from "../../../core/server/http-client";
import { PACIENTES_URLS } from "../../../core/server/urls/pacientes";
import type {
    CreatePacienteApiRequest,
    CreatePacienteApiResponse,
} from "../adapters/api-contract";

export async function addPacienteService(
    payload: CreatePacienteApiRequest,
): Promise<CreatePacienteApiResponse> {
    const { data } = await http.post<CreatePacienteApiResponse>(
        PACIENTES_URLS.BASE,
        payload,
    );
    return data;
}
