package com.estetica.grisel.features.pacientes.persistence;

import com.estetica.grisel.features.pacientes.domain.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface PacienteDAOSQL extends JpaRepository<Paciente, UUID> {

    boolean existsByDni(String dni);

    boolean existsByDniAndIdNot(String dni, UUID id);

    List<Paciente> findByActivoTrueOrderByNombreApellidoAsc();

    @Query("""
            SELECT p FROM Paciente p
            WHERE p.activo = true
              AND (LOWER(p.nombreApellido) LIKE LOWER(CONCAT('%', :query, '%'))
                   OR p.dni LIKE CONCAT('%', :query, '%'))
            ORDER BY p.nombreApellido ASC
            """)
    List<Paciente> buscarActivos(@Param("query") String query);
}