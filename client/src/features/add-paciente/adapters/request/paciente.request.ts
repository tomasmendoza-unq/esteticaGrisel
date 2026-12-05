import type { PacienteFormValues } from "../../types/paciente-form.types";
import type { CreatePacienteApiRequest } from "../api-contract";

export function toCreatePacienteApiRequest(
    values: PacienteFormValues,
): CreatePacienteApiRequest {
    const { anamnesis } = values;

    return {
        nombre: values.nombre.trim(),
        apellido: values.apellido.trim(),
        telefono: values.telefono.trim(),
        fechaNacimiento: values.fechaNacimiento ?? "",
        email: values.email.trim() || undefined,
        ocupacion: values.ocupacion.trim() || undefined,
        domicilio: values.domicilio.trim() || undefined,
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
            tratamientosAnteriores: anamnesis.tratamientosAnteriores
                .map((item) => item.trim())
                .filter(Boolean),
            diabetes: anamnesis.diabetes,
            cancer: anamnesis.cancer,
            covid: anamnesis.covid,
            secuelasCovid: anamnesis.covid
                ? anamnesis.secuelasCovid.trim() || undefined
                : undefined,
            embarazo: anamnesis.embarazo,
            lactancia: anamnesis.lactancia,
            marcapasos: anamnesis.marcapasos,
            enfermedadesHormonales: anamnesis.enfermedadesHormonales,
            detalleEnfermedadesHormonales: anamnesis.enfermedadesHormonales
                ? anamnesis.detalleEnfermedadesHormonales.trim() || undefined
                : undefined,
            anticonceptivos: anamnesis.anticonceptivos,
            tieneImplantes: anamnesis.tieneImplantes,
            detalleImplante: anamnesis.tieneImplantes
                ? anamnesis.detalleImplante.trim() || null
                : null,
            cirugias: anamnesis.cirugias
                .map((item) => item.trim())
                .filter(Boolean),
            tomaAlcohol: anamnesis.tomaAlcohol,
            fuma: anamnesis.fuma,
            tomaSol: anamnesis.tomaSol,
        },
    };
}
