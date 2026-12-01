package com.estetica.grisel.features.sesiones.contracts;

import com.estetica.grisel.features.sesiones.domain.Sesion;

import java.util.List;
import java.util.UUID;

public interface SesionDataService {

    Sesion save(UUID pacienteId, Sesion sesion);

    List<Sesion> findByPacienteId(UUID pacienteId);

    Sesion update(UUID pacienteId, UUID sesionId, Sesion sesion);
}
