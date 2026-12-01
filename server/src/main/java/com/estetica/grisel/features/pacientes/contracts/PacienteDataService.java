package com.estetica.grisel.features.pacientes.contracts;

import com.estetica.grisel.features.pacientes.domain.Paciente;

import java.util.List;
import java.util.UUID;

public interface PacienteDataService {
    /**
     * Devuelve el listado de pacientes activos, filtrado opcionalmente por nombre o DNI
     * y ordenado alfabéticamente por nombre (sin distinguir mayúsculas de minúsculas).
     *
     * <p>Leyes:
     * <ol>
     *   <li>Sin pacientes activos guardados, {@code findAll(query)} devuelve una lista vacía
     *       (nunca {@code null}).</li>
     *   <li>Si {@code query} es {@code null} o blanco, devuelve todos los pacientes activos.</li>
     *   <li>Si {@code query} tiene texto, devuelve solo los pacientes activos cuyo
     *       {@code nombreApellido} o {@code dni} contengan {@code query} (case-insensitive).</li>
     *   <li>Para todo {@code p} activo:
     *       después de {@code save(p)}, {@code findAll(null)} contiene a {@code p}.</li>
     *   <li>Para todo {@code p} nuevo:
     *       {@code save(p)} aumenta en uno el tamaño de {@code findAll(null)}.</li>
     *   <li>Para todo estado del sistema:
     *       {@code findAll(query)} llamado dos veces seguidas sin mutaciones devuelve el mismo resultado.</li>
     *   <li>Para todo estado del sistema y todo par de posiciones {@code i < j}:
     *       {@code findAll(query).get(i).getNombreApellido()} es menor o igual que
     *       {@code findAll(query).get(j).getNombreApellido()}, sin distinguir mayúsculas.</li>
     * </ol>
     *
     * @param query texto opcional para filtrar por nombre o DNI; {@code null} o vacío para listar todos
     * @return la lista de pacientes activos ordenada por nombre, vacía si no hay coincidencias
     */
    List<Paciente> findAll(String query);

    /**
     * Devuelve un paciente activo basándose en el UUID proporcionado.
     *
     * <p>Leyes:
     * <ol>
     *   <li>Sin pacientes guardados o si el paciente está inactivo, {@code findById(id)} lanza
     *       {@code ResourceNotFoundException}.</li>
     *   <li>Para todo {@code p} activo:
     *       después de {@code saved = save(p)}, {@code findById(saved.getId())} equivale a {@code saved}.</li>
     *   <li>Después de {@code delete(id)}, {@code findById(id)} lanza {@code ResourceNotFoundException}.</li>
     * </ol>
     *
     * @param id identificador único del paciente
     * @return el paciente activo con el UUID buscado
     * @throws com.estetica.grisel.core.exception.domain.ResourceNotFoundException si no existe un paciente activo con ese {@code id}
     */
    Paciente findById(UUID id);

    /**
     * Persiste un nuevo paciente en el sistema, asignándole un UUID generado automáticamente.
     *
     * <p>Leyes:
     * <ol>
     *   <li>Después de {@code saved = save(p)}, {@code saved.getId() != null} y {@code saved.getActivo()} es {@code true}.</li>
     *   <li>Después de {@code saved = save(p)}, {@code findById(saved.getId())} equivale a {@code saved}.</li>
     *   <li>Si {@code p.getDni()} no es nulo y ya existe otro paciente con ese mismo DNI,
     *       {@code save(p)} lanza {@code BusinessConflictException} sin alterar el estado del sistema.</li>
     * </ol>
     *
     * @param paciente entidad con los datos del nuevo paciente a registrar
     * @return el paciente persistido con su UUID y marcas de auditoría generadas
     * @throws com.estetica.grisel.core.exception.domain.BusinessConflictException si el DNI ya se encuentra registrado en otro paciente
     */
    Paciente save(Paciente paciente);

    /**
     * Actualiza los datos de un paciente activo existente, devolviendo el paciente con los nuevos valores.
     *
     * <p>Leyes:
     * <ol>
     *   <li>Si no existe un paciente activo con {@code id}, {@code update(id, pacienteUpdated)} lanza
     *       {@code ResourceNotFoundException}.</li>
     *   <li>Si {@code pacienteUpdated.getDni()} pertenece a otro paciente distinto de {@code id},
     *       {@code update(id, pacienteUpdated)} lanza {@code BusinessConflictException}.</li>
     *   <li>Después de {@code updated = update(id, pacienteUpdated)}, {@code updated.getId().equals(id)}
     *       y {@code findById(id)} refleja los nuevos datos sin duplicar registros en {@code findAll(null)}.</li>
     * </ol>
     *
     * @param id identificador único del paciente a actualizar
     * @param pacienteUpdated datos nuevos a aplicar sobre el paciente existente
     * @return el paciente actualizado
     * @throws com.estetica.grisel.core.exception.domain.ResourceNotFoundException si no existe un paciente activo con ese {@code id}
     * @throws com.estetica.grisel.core.exception.domain.BusinessConflictException si el nuevo DNI ya está asignado a otro paciente
     */
    Paciente update(UUID id, Paciente pacienteUpdated);

    /**
     * Realiza una baja lógica del paciente activo indicado por su UUID.
     *
     * <p>Leyes:
     * <ol>
     *   <li>Si no existe un paciente activo con {@code id}, {@code delete(id)} lanza
     *       {@code ResourceNotFoundException}.</li>
     *   <li>Después de {@code delete(id)}, {@code findAll(null)} disminuye su tamaño en uno y no contiene al paciente.</li>
     *   <li>Después de {@code delete(id)}, {@code findById(id)} lanza {@code ResourceNotFoundException}.</li>
     * </ol>
     *
     * @param id identificador único del paciente a dar de baja
     * @throws com.estetica.grisel.core.exception.domain.ResourceNotFoundException si no existe un paciente activo con ese {@code id}
     */
    void delete(UUID id);
}
