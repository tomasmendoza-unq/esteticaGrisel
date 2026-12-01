package com.estetica.grisel.features.pacientes.service;

import com.estetica.grisel.core.exception.domain.BusinessConflictException;
import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.features.pacientes.persistence.PacienteDAOSQL;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PacienteServiceImpl implements PacienteDataService {

    private final PacienteDAOSQL pacienteDAOSQL;

    @Override
    @Transactional(readOnly = true)
    public List<Paciente> findAll(String query) {
        if (query == null || query.isBlank()) {
            return pacienteDAOSQL.findByActivoTrueOrderByNombreApellidoAsc();
        }
        return pacienteDAOSQL.buscarActivos(query.trim());
    }

    @Override
    @Transactional(readOnly = true)
    public Paciente findById(UUID id) {
        return pacienteDAOSQL.findById(id)
                .filter(Paciente::getActivo)
                .orElseThrow(() -> new ResourceNotFoundException("Paciente no encontrado con id: " + id));
    }

    @Override
    @Transactional
    public Paciente save(Paciente paciente) {
        if(pacienteDAOSQL.existsByDni(paciente.getDni())) throw new BusinessConflictException("Ya existe otro paciente con el DNI: " + paciente.getDni());
        return pacienteDAOSQL.save(paciente);
    }

    @Override
    @Transactional
    public Paciente update(UUID id, Paciente pacienteUpdated) {
        Paciente existing = findById(id);

        String dni = pacienteUpdated.getDni();
        if (dni != null && pacienteDAOSQL.existsByDniAndIdNot(dni, id)) {
            throw new BusinessConflictException("Ya existe otro paciente con el DNI: " + dni);
        }

        existing.update(pacienteUpdated);

        return pacienteDAOSQL.save(existing);
    }

    @Override
    @Transactional
    public void delete(UUID id) {
        Paciente existing = findById(id);
        existing.setActivo(false);
        pacienteDAOSQL.save(existing);
    }
}