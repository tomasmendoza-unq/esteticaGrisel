package com.estetica.grisel.features.sesiones.domain;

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

@Entity
@Table(
        name = "sesion_fotos",
        indexes = @Index(
                name = "idx_sesion_fotos_sesion_orden_created",
                columnList = "sesion_id, orden, created_at"
        )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SesionFoto extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sesion_id", nullable = false)
    private Sesion sesion;

    @Column(name = "object_key", length = 500, nullable = false)
    private String objectKey;

    @Column(length = 700, nullable = false)
    private String url;

    @Column(length = 100)
    private String etiqueta;

    @Column(nullable = false)
    @Builder.Default
    private Integer orden = 0;
}
