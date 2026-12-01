package com.estetica.grisel.features.evaluaciones.service;

import com.estetica.grisel.features.evaluaciones.contracts.EvaluacionDataService;
import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import com.estetica.grisel.features.evaluaciones.persistence.EvaluacionDAOSQL;
import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EvaluacionServiceImpl implements EvaluacionDataService {

    private final EvaluacionDAOSQL evaluacionDAOSQL;
    private final PacienteDataService pacienteDataService;

    @Override
    @Transactional
    public EvaluacionCosmetologica save(UUID pacienteId, EvaluacionCosmetologica evaluacion) {
        evaluacion.setPaciente(pacienteDataService.findById(pacienteId));
        return evaluacionDAOSQL.save(evaluacion);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EvaluacionCosmetologica> findByPacienteId(UUID pacienteId) {
        pacienteDataService.findById(pacienteId);
        return evaluacionDAOSQL.findByPaciente_IdOrderByFechaEvaluacionDescIdDesc(pacienteId);
    }
}
