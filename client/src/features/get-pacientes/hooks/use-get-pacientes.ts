import { useQuery } from "@tanstack/react-query";
import { HttpError } from "@tomasmendoza-unq/http-client";
import type { Pacient } from "../domain/paciente";
import { getPacientesService } from "../services/get-pacientes.service";

export function useGetPacientes(search?: string) {
    return useQuery<Pacient[], HttpError>({
        queryKey: ["pacientes", "list", { search: search ?? "" }],
        queryFn: () => getPacientesService(search),
    });
}
