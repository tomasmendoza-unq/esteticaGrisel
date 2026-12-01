package com.estetica.grisel.features.evaluaciones.persistence;

import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface EvaluacionDAOSQL extends JpaRepository<EvaluacionCosmetologica, UUID> {

    List<EvaluacionCosmetologica> findByPaciente_IdOrderByFechaEvaluacionDescIdDesc(UUID pacienteId);
}
