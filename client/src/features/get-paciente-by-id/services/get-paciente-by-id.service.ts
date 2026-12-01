import http from "../../../core/server/http-client";
import { PACIENTES_URLS } from "../../../core/server/urls/pacientes";
import {
    toPacienteDetail,
    type PacienteDetailApiDto,
} from "../adapters/response/paciente-detail.adapter";
import type { PacienteDetail } from "../domain/paciente-detail";

export async function getPacienteByIdService(
    id: string,
): Promise<PacienteDetail> {
    const { data } = await http.get<PacienteDetailApiDto>(
        PACIENTES_URLS.BY_ID(id),
    );
    return toPacienteDetail(data);
}
