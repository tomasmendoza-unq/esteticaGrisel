package com.estetica.grisel.features.pacientes.domain;

import java.util.List;

public record AnamnesisData(
        List<String> antecedentesMedicos,
        Boolean tomaMedicacion,
        String detalleMedicacion,
        List<String> alergias,
        String detalleAlergias,
        Boolean embarazoOLactancia,
        Boolean usaMarcapasosOProtesisMetalicas,
        String observacionesGenerales,
        List<String> tratamientosAnteriores,
        Boolean diabetes,
        Boolean cancer,
        Boolean covid,
        String secuelasCovid,
        Boolean embarazo,
        Boolean lactancia,
        Boolean marcapasos,
        Boolean enfermedadesHormonales,
        String detalleEnfermedadesHormonales,
        Boolean anticonceptivos,
        Boolean tieneImplantes,
        String detalleImplante,
        List<String> cirugias,
        Boolean tomaAlcohol,
        Boolean fuma,
        Boolean tomaSol
) {
    public AnamnesisData {
        tieneImplantes = tieneImplantes != null && tieneImplantes;
    }
}