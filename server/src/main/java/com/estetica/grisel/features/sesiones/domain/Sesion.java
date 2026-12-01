package com.estetica.grisel.features.sesiones.domain;

import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.domain.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(
        name = "sesiones",
        indexes = @Index(
                name = "idx_sesiones_paciente_fecha_creacion",
                columnList = "paciente_id, fecha_sesion, created_at"
        )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Sesion extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "paciente_id", nullable = false)
    private Paciente paciente;

    @Column(name = "fecha_sesion", nullable = false)
    private LocalDate fechaSesion;

    @Column(name = "procedimientos_realizados", columnDefinition = "TEXT", nullable = false)
    private String procedimientosRealizados;

    @Column(name = "productos_aplicados", columnDefinition = "TEXT")
    private String productosAplicados;

    @Column(name = "sugerencias_domiciliarias", columnDefinition = "TEXT")
    private String sugerenciasDomiciliarias;

    @Column(columnDefinition = "TEXT")
    private String observaciones;

    public void update(Sesion updated) {
        this.fechaSesion = updated.getFechaSesion();
        this.procedimientosRealizados = updated.getProcedimientosRealizados();
        this.productosAplicados = updated.getProductosAplicados();
        this.sugerenciasDomiciliarias = updated.getSugerenciasDomiciliarias();
        this.observaciones = updated.getObservaciones();
    }
}
