package com.estetica.grisel.features.pacientes.dto.request;

import com.estetica.grisel.features.pacientes.domain.AnamnesisData;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.features.pacientes.annotations.ValidDNI;
import com.estetica.grisel.shared.annotations.BlankToNull;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record PacienteRequestDTO(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 150)
        @BlankToNull
        String nombre,

        @NotBlank(message = "El apellido es obligatorio")
        @Size(max = 150)
        @BlankToNull
        String apellido,

        @ValidDNI
        @BlankToNull
        String dni,

        LocalDate fechaNacimiento,

        @NotBlank(message = "El teléfono es obligatorio")
        @Size(max = 30)
        @BlankToNull
        String telefono,

        @Email(message = "El formato de email no es válido")
        @Size(max = 150)
        @BlankToNull
        String email,

        @Size(max = 120)
        @BlankToNull
        String ocupacion,

        @Size(max = 120)
        @BlankToNull
        String profesionalTratante,

        AnamnesisData anamnesis
) {
        public Paciente toModel() {
                return Paciente.builder()
                        .nombreApellido((nombre().trim() + " " + apellido().trim()).trim())
                        .dni(dni())
                        .fechaNacimiento(fechaNacimiento())
                        .telefono(telefono())
                        .email(email())
                        .ocupacion(ocupacion())
                        .profesionalTratante(profesionalTratante())
                        .anamnesis(anamnesis())
                        .build();
        }
}