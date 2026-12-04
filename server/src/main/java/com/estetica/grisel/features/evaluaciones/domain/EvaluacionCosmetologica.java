package com.estetica.grisel.features.evaluaciones.domain;

import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.domain.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(
        name = "evaluaciones_cosmetologicas",
        indexes = @Index(
                name = "idx_evaluaciones_paciente_fecha",
                columnList = "paciente_id, fecha_evaluacion"
        )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EvaluacionCosmetologica extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "paciente_id", nullable = false)
    private Paciente paciente;

    @Column(name = "fecha_evaluacion", nullable = false)
    @Builder.Default
    private LocalDate fechaEvaluacion = LocalDate.now();

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FototipoFitzpatrick fototipo;

    @Enumerated(EnumType.STRING)
    @Column(name = "escala_glogau", nullable = false)
    private EscalaGlogau escalaGlogau;

    @Enumerated(EnumType.STRING)
    @Column(name = "biotipo_cutaneo", nullable = false)
    private BiotipoCutaneo biotipoCutaneo;

    @Enumerated(EnumType.STRING)
    @Column(name = "grado_alteracion", nullable = false)
    private GradoAlteracion gradoAlteracion;

    @Column(name = "detalle_alteracion", length = 500)
    private String detalleAlteracion;

    @Enumerated(EnumType.STRING)
    @Column(name = "grado_flacidez", nullable = false)
    private GradoFlacidez gradoFlacidez;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "zonas_a_tratar", columnDefinition = "jsonb", nullable = false)
    private List<ZonaTratamiento> zonasATratar;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "lesiones_piel", columnDefinition = "jsonb")
    private List<LesionCutanea> lesionesPiel;

    @Enumerated(EnumType.STRING)
    @Column(name = "sensibilidad_piel", length = 30)
    private SensibilidadPiel sensibilidadPiel;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "objetivos", columnDefinition = "jsonb")
    private List<String> objetivos;

    @Column(columnDefinition = "TEXT")
    private String observaciones;

    @PrePersist
    private void setDefaultFechaEvaluacion() {
        if (fechaEvaluacion == null) {
            fechaEvaluacion = LocalDate.now();
        }
    }
}
