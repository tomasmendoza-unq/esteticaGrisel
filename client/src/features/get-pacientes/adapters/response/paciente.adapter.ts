import type { Pacient } from "../../domain/paciente";
import type { PacienteApiResponse } from "../../../../shared/paciente-api-contract";

export type PacienteListApiDto = PacienteApiResponse;

export function toPacient(dto: PacienteListApiDto): Pacient {
    const a = dto.anamnesis;
    const partes = (dto.nombreApellido ?? "").trim().split(/\s+/);
    const nombre = partes[0] ?? "";
    const apellido = partes.slice(1).join(" ");

    const tieneAlertasClinicas = Boolean(
        a?.embarazoOLactancia ||
        a?.usaMarcapasosOProtesisMetalicas ||
        a?.tomaMedicacion ||
        (a?.alergias?.length ?? 0) > 0 ||
        (a?.antecedentesMedicos?.length ?? 0) > 0,
    );

    return {
        id: String(dto.id),
        nombre,
        apellido,
        nombreCompleto: dto.nombreApellido,
        dni: dto.dni ?? undefined,
        telefono: dto.telefono,
        whatsappUrl: dto.whatsappUrl,
        email: dto.email ?? undefined,
        tieneAlertasClinicas,
    };
}

export function toPacientList(dtos: PacienteListApiDto[]): Pacient[] {
    return (dtos ?? []).map(toPacient);
}
