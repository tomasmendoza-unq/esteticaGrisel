package com.estetica.grisel.features.sesiones.dto.response;

import com.estetica.grisel.features.sesiones.domain.SesionFoto;

import java.time.LocalDateTime;
import java.util.UUID;

public record SesionFotoResponseDTO(
        UUID id,
        String url,
        String etiqueta,
        LocalDateTime createdAt
) {

    public static SesionFotoResponseDTO from(SesionFoto foto) {
        return new SesionFotoResponseDTO(
                foto.getId(),
                foto.getUrl(),
                foto.getEtiqueta(),
                foto.getCreatedAt()
        );
    }
}
