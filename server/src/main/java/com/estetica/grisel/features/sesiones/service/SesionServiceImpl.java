package com.estetica.grisel.features.sesiones.service;

import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import com.estetica.grisel.features.sesiones.contracts.SesionDataService;
import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.features.sesiones.persistence.SesionDAOSQL;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SesionServiceImpl implements SesionDataService {

    private final SesionDAOSQL sesionDAOSQL;
    private final PacienteDataService pacienteDataService;

    @Override
    @Transactional
    public Sesion save(UUID pacienteId, Sesion sesion) {
        sesion.setPaciente(pacienteDataService.findById(pacienteId));
        if (sesion.getFechaSesion() == null) {
            sesion.setFechaSesion(LocalDate.now());
        }
        return sesionDAOSQL.save(sesion);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Sesion> findByPacienteId(UUID pacienteId) {
        pacienteDataService.findById(pacienteId);
        return sesionDAOSQL.findByPaciente_IdOrderByFechaSesionDescCreatedAtDesc(pacienteId);
    }

    @Override
    @Transactional
    public Sesion update(UUID pacienteId, UUID sesionId, Sesion sesion) {
        pacienteDataService.findById(pacienteId);
        Sesion existing = sesionDAOSQL.findByIdAndPaciente_Id(sesionId, pacienteId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Sesión no encontrada con id: " + sesionId + " para paciente: " + pacienteId
                ));

        if (sesion.getFechaSesion() == null) {
            sesion.setFechaSesion(LocalDate.now());
        }
        existing.update(sesion);
        return sesionDAOSQL.save(existing);
    }
}
