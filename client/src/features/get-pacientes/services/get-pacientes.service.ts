import http from "../../../core/server/http-client";
import { PACIENTES_URLS } from "../../../core/server/urls/pacientes";
import {
    toPacientList,
    type PacienteListApiDto,
} from "../adapters/response/paciente.adapter";

import type { Pacient } from "../domain/paciente";

export async function getPacientesService(search?: string): Promise<Pacient[]> {
    const params = search?.trim() ? { q: search.trim() } : undefined;
    const { data } = await http.get<PacienteListApiDto[]>(PACIENTES_URLS.BASE, {
        params,
    });
    return toPacientList(data);
}
