package com.estetica.grisel.features.sesiones.persistence;

import com.estetica.grisel.features.sesiones.domain.SesionFoto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface SesionFotoRepository extends JpaRepository<SesionFoto, UUID> {

    long countBySesion_Id(UUID sesionId);

    Optional<SesionFoto> findByIdAndSesion_Id(UUID fotoId, UUID sesionId);
}
