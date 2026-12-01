package com.estetica.grisel.features.sesiones.dto.request;

import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.shared.annotations.BlankToNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PastOrPresent;

import java.time.LocalDate;

public record SesionRequestDTO(
        @PastOrPresent(message = "La fecha de la sesión no puede ser futura")
        LocalDate fechaSesion,

        @NotBlank(message = "Los procedimientos realizados son obligatorios")
        @BlankToNull
        String procedimientosRealizados,

        @BlankToNull
        String productosAplicados,

        @BlankToNull
        String sugerenciasDomiciliarias,

        @BlankToNull
        String observaciones
) {

    public Sesion toModel() {
        return Sesion.builder()
                .fechaSesion(fechaSesion)
                .procedimientosRealizados(procedimientosRealizados)
                .productosAplicados(productosAplicados)
                .sugerenciasDomiciliarias(sugerenciasDomiciliarias)
                .observaciones(observaciones)
                .build();
    }
}
