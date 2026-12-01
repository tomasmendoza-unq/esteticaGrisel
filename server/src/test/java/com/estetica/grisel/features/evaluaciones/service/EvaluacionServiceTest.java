package com.estetica.grisel.features.evaluaciones.service;

import com.estetica.grisel.core.BaseIntegrationTest;
import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.evaluaciones.contracts.EvaluacionDataService;
import com.estetica.grisel.features.evaluaciones.domain.BiotipoCutaneo;
import com.estetica.grisel.features.evaluaciones.domain.EscalaGlogau;
import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import com.estetica.grisel.features.evaluaciones.domain.FototipoFitzpatrick;
import com.estetica.grisel.features.evaluaciones.domain.GradoAlteracion;
import com.estetica.grisel.features.evaluaciones.domain.GradoFlacidez;
import com.estetica.grisel.features.evaluaciones.domain.ZonaTratamiento;
import com.estetica.grisel.features.evaluaciones.dto.response.EvaluacionResponseDTO;
import com.estetica.grisel.features.evaluaciones.persistence.EvaluacionDAOSQL;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.impl.FixturePaciente;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EvaluacionServiceTest extends BaseIntegrationTest {

    @Autowired
    private EvaluacionDataService evaluacionDataService;

    @Autowired
    private EvaluacionDAOSQL evaluacionDAOSQL;

    @Autowired
    private FixturePaciente fixturePaciente;

    @Test
    void guardarEvaluacionConservaZonasJsonbYLaAsociaAlPaciente() {
        Paciente paciente = fixturePaciente.get();
        List<ZonaTratamiento> zonas = List.of(
                ZonaTratamiento.FRENTE,
                ZonaTratamiento.POMULOS_MEJILLAS
        );

        EvaluacionCosmetologica saved = evaluacionDataService.save(
                paciente.getId(),
                evaluacion(LocalDate.now(), zonas)
        );
        EvaluacionCosmetologica persisted = evaluacionDAOSQL.findById(saved.getId()).orElseThrow();

        assertEquals(paciente.getId(), persisted.getPaciente().getId());
        assertEquals(zonas, persisted.getZonasATratar());
        assertNotNull(persisted.getId());
    }

    @Test
    void listarEvaluacionesOrdenadasPorFechaDescendente() {
        Paciente paciente = fixturePaciente.get();
        LocalDate hoy = LocalDate.now();
        EvaluacionCosmetologica anterior = evaluacionDataService.save(
                paciente.getId(),
                evaluacion(hoy.minusDays(2), List.of(ZonaTratamiento.CUELLO))
        );
        EvaluacionCosmetologica reciente = evaluacionDataService.save(
                paciente.getId(),
                evaluacion(hoy, List.of(ZonaTratamiento.ABDOMEN))
        );
        evaluacionDataService.save(
                fixturePaciente.get().getId(),
                evaluacion(hoy, List.of(ZonaTratamiento.BRAZOS))
        );

        List<EvaluacionCosmetologica> result = evaluacionDataService.findByPacienteId(paciente.getId());

        assertEquals(2, result.size());
        assertEquals(List.of(reciente.getId(), anterior.getId()), result.stream()
                .map(EvaluacionCosmetologica::getId)
                .toList());
        assertEquals(
                paciente.getId(),
                EvaluacionResponseDTO.from(result.getFirst()).pacienteId()
        );
    }

    @Test
    void listarPacienteSinEvaluacionesDevuelveListaVacia() {
        Paciente paciente = fixturePaciente.get();

        assertTrue(evaluacionDataService.findByPacienteId(paciente.getId()).isEmpty());
    }

    @Test
    void rechazarGuardarYListarParaPacienteInexistente() {
        UUID pacienteIdInexistente = UUID.randomUUID();

        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluacionDataService.save(
                        pacienteIdInexistente,
                        evaluacion(LocalDate.now(), List.of(ZonaTratamiento.FRENTE))
                )
        );
        assertThrows(
                ResourceNotFoundException.class,
                () -> evaluacionDataService.findByPacienteId(pacienteIdInexistente)
        );
    }

    private EvaluacionCosmetologica evaluacion(LocalDate fecha, List<ZonaTratamiento> zonas) {
        return EvaluacionCosmetologica.builder()
                .fechaEvaluacion(fecha)
                .fototipo(FototipoFitzpatrick.TIPO_III)
                .escalaGlogau(EscalaGlogau.GRADO_II)
                .biotipoCutaneo(BiotipoCutaneo.MIXTA)
                .gradoAlteracion(GradoAlteracion.LEVE)
                .detalleAlteracion("Deshidratación superficial")
                .gradoFlacidez(GradoFlacidez.SIN_FLACIDEZ)
                .zonasATratar(zonas)
                .observaciones("Evaluación de prueba")
                .build();
    }
}
