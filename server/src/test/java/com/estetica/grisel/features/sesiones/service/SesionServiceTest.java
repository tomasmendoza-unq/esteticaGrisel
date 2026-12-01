package com.estetica.grisel.features.sesiones.service;

import com.estetica.grisel.core.BaseIntegrationTest;
import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.features.sesiones.contracts.SesionDataService;
import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.features.sesiones.dto.request.SesionRequestDTO;
import com.estetica.grisel.features.sesiones.persistence.SesionDAOSQL;
import com.estetica.grisel.shared.impl.FixturePaciente;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SesionServiceTest extends BaseIntegrationTest {

    @Autowired
    private SesionDataService sesionDataService;

    @Autowired
    private SesionDAOSQL sesionDAOSQL;

    @Autowired
    private FixturePaciente fixturePaciente;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void guardarSesionConservaTextosLargosYLaAsociaAlPaciente() {
        Paciente paciente = fixturePaciente.get();
        String procedimientos = "Procedimiento clínico detallado. ".repeat(500);
        String productos = "Producto aplicado en gabinete. ".repeat(500);
        String sugerencias = "Rutina domiciliaria recomendada. ".repeat(500);
        String observaciones = "Observación clínica. ".repeat(500);

        Sesion saved = sesionDataService.save(
                paciente.getId(),
                sesion(LocalDate.now(), procedimientos, productos, sugerencias, observaciones)
        );
        Sesion persisted = sesionDAOSQL.findById(saved.getId()).orElseThrow();

        assertEquals(paciente.getId(), persisted.getPaciente().getId());
        assertEquals(procedimientos, persisted.getProcedimientosRealizados());
        assertEquals(productos, persisted.getProductosAplicados());
        assertEquals(sugerencias, persisted.getSugerenciasDomiciliarias());
        assertEquals(observaciones, persisted.getObservaciones());
    }

    @Test
    void defaultFechaYNormalizaCamposOpcionalesEnBlanco() throws Exception {
        SesionRequestDTO request = objectMapper.readValue("""
                {
                  "procedimientosRealizados": "  Higiene facial completa  ",
                  "productosAplicados": "   ",
                  "sugerenciasDomiciliarias": "\\t ",
                  "observaciones": ""
                }
                """, SesionRequestDTO.class);

        assertEquals("Higiene facial completa", request.procedimientosRealizados());
        assertNull(request.productosAplicados());
        assertNull(request.sugerenciasDomiciliarias());
        assertNull(request.observaciones());

        Sesion saved = sesionDataService.save(fixturePaciente.get().getId(), request.toModel());

        assertEquals(LocalDate.now(), saved.getFechaSesion());
        assertNull(saved.getProductosAplicados());
        assertNull(saved.getSugerenciasDomiciliarias());
        assertNull(saved.getObservaciones());
    }

    @Test
    void listarSesionesOrdenadasPorFechaYCreacionDescendente() {
        Paciente paciente = fixturePaciente.get();
        LocalDate hoy = LocalDate.now();
        Sesion anterior = sesionDataService.save(
                paciente.getId(),
                sesion(hoy.minusDays(1), "Anterior", null, null, null)
        );
        Sesion reciente = sesionDataService.save(
                paciente.getId(),
                sesion(hoy, "Primera hoy", null, null, null)
        );
        Sesion masReciente = sesionDataService.save(
                paciente.getId(),
                sesion(hoy, "Última hoy", null, null, null)
        );
        sesionDataService.save(
                fixturePaciente.get().getId(),
                sesion(hoy, "De otro paciente", null, null, null)
        );

        List<Sesion> result = sesionDataService.findByPacienteId(paciente.getId());

        assertEquals(3, result.size());
        assertEquals(
                List.of(masReciente.getId(), reciente.getId(), anterior.getId()),
                result.stream().map(Sesion::getId).toList()
        );
    }

    @Test
    void listarPacienteSinSesionesDevuelveListaVacia() {
        Paciente paciente = fixturePaciente.get();

        assertTrue(sesionDataService.findByPacienteId(paciente.getId()).isEmpty());
    }

    @Test
    void rechazarGuardarListarOActualizarParaPacienteInexistente() {
        UUID pacienteIdInexistente = UUID.randomUUID();

        assertThrows(
                ResourceNotFoundException.class,
                () -> sesionDataService.save(
                        pacienteIdInexistente,
                        sesion(LocalDate.now(), "Procedimiento", null, null, null)
                )
        );
        assertThrows(
                ResourceNotFoundException.class,
                () -> sesionDataService.findByPacienteId(pacienteIdInexistente)
        );
        assertThrows(
                ResourceNotFoundException.class,
                () -> sesionDataService.update(
                        pacienteIdInexistente,
                        UUID.randomUUID(),
                        sesion(LocalDate.now(), "Procedimiento", null, null, null)
                )
        );
    }

    @Test
    void actualizarSesionSoloSiPerteneceAlPaciente() {
        Paciente paciente = fixturePaciente.get();
        Sesion original = sesionDataService.save(
                paciente.getId(),
                sesion(LocalDate.now().minusDays(1), "Procedimiento original", "Producto", null, "Nota")
        );
        Sesion updated = sesionDataService.update(
                paciente.getId(),
                original.getId(),
                sesion(LocalDate.now(), "Procedimiento actualizado", null, "Rutina nueva", null)
        );

        assertEquals(original.getId(), updated.getId());
        assertEquals("Procedimiento actualizado", updated.getProcedimientosRealizados());
        assertNull(updated.getProductosAplicados());
        assertEquals("Rutina nueva", updated.getSugerenciasDomiciliarias());
        assertNull(updated.getObservaciones());

        Paciente otroPaciente = fixturePaciente.get();
        assertThrows(
                ResourceNotFoundException.class,
                () -> sesionDataService.update(
                        otroPaciente.getId(),
                        original.getId(),
                        sesion(LocalDate.now(), "No corresponde", null, null, null)
                )
        );
    }

    private Sesion sesion(
            LocalDate fecha,
            String procedimientos,
            String productos,
            String sugerencias,
            String observaciones
    ) {
        return Sesion.builder()
                .fechaSesion(fecha)
                .procedimientosRealizados(procedimientos)
                .productosAplicados(productos)
                .sugerenciasDomiciliarias(sugerencias)
                .observaciones(observaciones)
                .build();
    }
}
