package com.estetica.grisel.features.pacientes.domain;

import com.estetica.grisel.shared.domain.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;

@Entity
@Table(
        name = "pacientes",
        indexes = {
                @Index(name = "idx_pacientes_dni", columnList = "dni"),
                @Index(name = "idx_pacientes_nombre", columnList = "nombre_apellido")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Paciente extends BaseEntity {

    @Column(name = "nombre_apellido", nullable = false, length = 150)
    private String nombreApellido;

    @Column(unique = true, length = 20)
    private String dni;

    @Column(name = "fecha_nacimiento")
    private LocalDate fechaNacimiento;

    @Column(nullable = false, length = 30)
    private String telefono;

    @Column(length = 150)
    private String email;

    @Column(length = 120)
    private String ocupacion;

    @Column(name = "profesional_tratante", length = 120)
    private String profesionalTratante;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private AnamnesisData anamnesis;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;

    public void update(Paciente pacienteUpdated) {
        this.nombreApellido = pacienteUpdated.getNombreApellido();
        this.dni = pacienteUpdated.getDni();
        this.fechaNacimiento = pacienteUpdated.getFechaNacimiento();
        this.telefono = pacienteUpdated.getTelefono();
        this.email = pacienteUpdated.getEmail();
        this.ocupacion = pacienteUpdated.getOcupacion();
        this.profesionalTratante = pacienteUpdated.getProfesionalTratante();
        this.anamnesis = pacienteUpdated.getAnamnesis();
    }

}