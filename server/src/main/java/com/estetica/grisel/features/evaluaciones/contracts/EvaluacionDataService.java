package com.estetica.grisel.features.evaluaciones.contracts;

import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;

import java.util.List;
import java.util.UUID;

public interface EvaluacionDataService {

    EvaluacionCosmetologica save(UUID pacienteId, EvaluacionCosmetologica evaluacion);

    List<EvaluacionCosmetologica> findByPacienteId(UUID pacienteId);
}
