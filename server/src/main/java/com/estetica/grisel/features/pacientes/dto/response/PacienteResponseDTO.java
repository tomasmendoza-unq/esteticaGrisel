package com.estetica.grisel.features.pacientes.dto.response;

import com.estetica.grisel.features.pacientes.domain.AnamnesisData;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.annotations.WhatsappUrl;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public record PacienteResponseDTO(
        UUID id,
        String nombreApellido,
        LocalDate fechaNacimiento,
        String telefono,
        @WhatsappUrl
        String whatsappUrl,
        String email,
        String ocupacion,
        String domicilio,
        String profesionalTratante,
        AnamnesisData anamnesis,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public static PacienteResponseDTO from(Paciente paciente) {
        return new PacienteResponseDTO(
                paciente.getId(),
                paciente.getNombreApellido(),
                paciente.getFechaNacimiento(),
                paciente.getTelefono(),
                paciente.getTelefono(),
                paciente.getEmail(),
                paciente.getOcupacion(),
                paciente.getDomicilio(),
                paciente.getProfesionalTratante(),
                paciente.getAnamnesis(),
                paciente.getCreatedAt(),
                paciente.getUpdatedAt()
        );
    }
}