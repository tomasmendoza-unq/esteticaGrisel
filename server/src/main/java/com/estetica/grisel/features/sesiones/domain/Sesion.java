package com.estetica.grisel.features.sesiones.domain;

import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.domain.BaseEntity;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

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

    @OneToMany(mappedBy = "sesion", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("orden ASC, createdAt ASC")
    @Builder.Default
    private List<SesionFoto> fotos = new ArrayList<>();

    public void update(Sesion updated) {
        this.fechaSesion = updated.getFechaSesion();
        this.procedimientosRealizados = updated.getProcedimientosRealizados();
        this.productosAplicados = updated.getProductosAplicados();
        this.sugerenciasDomiciliarias = updated.getSugerenciasDomiciliarias();
        this.observaciones = updated.getObservaciones();
    }
}
