import type { PacienteFormValues } from "../../types/paciente-form.types";
import type { CreatePacienteApiRequest } from "../api-contract";

export function toCreatePacienteApiRequest(
    values: PacienteFormValues,
): CreatePacienteApiRequest {
    const { anamnesis } = values;

    return {
        nombre: values.nombre.trim(),
        apellido: values.apellido.trim(),
        dni: values.dni.trim(),
        telefono: values.telefono.trim(),
        fechaNacimiento: values.fechaNacimiento ?? "",
        email: values.email.trim(),
        ocupacion: values.ocupacion.trim() || undefined,
        profesionalTratante: values.profesionalTratante.trim() || undefined,
        anamnesis: {
            antecedentesMedicos: anamnesis.antecedentesMedicos,
            tomaMedicacion: anamnesis.tomaMedicacion,
            detalleMedicacion: anamnesis.tomaMedicacion
                ? anamnesis.detalleMedicacion.trim() || undefined
                : undefined,
            alergias: anamnesis.alergias,
            detalleAlergias:
                anamnesis.alergias.length > 0
                    ? anamnesis.detalleAlergias.trim() || undefined
                    : undefined,
            embarazoOLactancia: anamnesis.embarazoOLactancia,
            usaMarcapasosOProtesisMetalicas:
                anamnesis.usaMarcapasosOProtesisMetalicas,
            observacionesGenerales:
                anamnesis.observacionesGenerales.trim() || undefined,
        },
    };
}
