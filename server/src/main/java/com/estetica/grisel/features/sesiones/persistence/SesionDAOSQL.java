package com.estetica.grisel.features.sesiones.persistence;

import com.estetica.grisel.features.sesiones.domain.Sesion;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SesionDAOSQL extends JpaRepository<Sesion, UUID> {

    @EntityGraph(attributePaths = "fotos")
    List<Sesion> findByPaciente_IdOrderByFechaSesionDescCreatedAtDesc(UUID pacienteId);

    @EntityGraph(attributePaths = "fotos")
    Optional<Sesion> findByIdAndPaciente_Id(UUID sesionId, UUID pacienteId);
}
