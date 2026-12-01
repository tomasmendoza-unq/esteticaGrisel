import http from "../../../core/server/http-client";
import { PACIENTES_URLS } from "../../../core/server/urls/pacientes";

export async function deletePacienteService(id: string): Promise<void> {
    await http.delete(PACIENTES_URLS.BY_ID(id));
}
