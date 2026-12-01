import http from "../../../core/server/http-client";
import { PACIENTES_URLS } from "../../../core/server/urls/pacientes";
import type {
    UpdatePacienteApiRequest,
    UpdatePacienteApiResponse,
} from "../adapters/api-contract";

export async function editPacienteService(
    id: string,
    payload: UpdatePacienteApiRequest,
): Promise<UpdatePacienteApiResponse> {
    const { data } = await http.put<UpdatePacienteApiResponse>(
        PACIENTES_URLS.BY_ID(id),
        payload,
    );
    return data;
}
