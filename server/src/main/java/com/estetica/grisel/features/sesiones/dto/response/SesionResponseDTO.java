package com.estetica.grisel.features.sesiones.dto.response;

import com.estetica.grisel.features.sesiones.domain.Sesion;

import java.time.LocalDate;
import java.util.UUID;

public record SesionResponseDTO(
        UUID id,
        UUID pacienteId,
        LocalDate fechaSesion,
        String procedimientosRealizados,
        String productosAplicados,
        String sugerenciasDomiciliarias,
        String observaciones
) {

    public static SesionResponseDTO from(Sesion sesion) {
        return new SesionResponseDTO(
                sesion.getId(),
                sesion.getPaciente().getId(),
                sesion.getFechaSesion(),
                sesion.getProcedimientosRealizados(),
                sesion.getProductosAplicados(),
                sesion.getSugerenciasDomiciliarias(),
                sesion.getObservaciones()
        );
    }
}
