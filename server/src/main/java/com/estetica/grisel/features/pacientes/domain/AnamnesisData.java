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
        String observacionesGenerales
) {
}