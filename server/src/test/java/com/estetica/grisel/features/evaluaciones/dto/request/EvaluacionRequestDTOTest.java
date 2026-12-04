package com.estetica.grisel.features.evaluaciones.dto.request;

import com.estetica.grisel.features.evaluaciones.domain.BiotipoCutaneo;
import com.estetica.grisel.features.evaluaciones.domain.EscalaGlogau;
import com.estetica.grisel.features.evaluaciones.domain.FototipoFitzpatrick;
import com.estetica.grisel.features.evaluaciones.domain.GradoAlteracion;
import com.estetica.grisel.features.evaluaciones.domain.GradoFlacidez;
import com.estetica.grisel.features.evaluaciones.domain.LesionCutanea;
import com.estetica.grisel.features.evaluaciones.domain.SensibilidadPiel;
import com.estetica.grisel.features.evaluaciones.domain.ZonaTratamiento;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EvaluacionRequestDTOTest {

    @Test
    void rechazarFechaFuturaCamposObligatoriosYListaDeZonasVacia() {
        EvaluacionRequestDTO request = new EvaluacionRequestDTO(
                LocalDate.now().plusDays(1),
                null,
                null,
                null,
                null,
                null,
                null,
                List.of(),
                null,
                null,
                null,
                null
        );

        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            Set<String> invalidFields = validator.validate(request).stream()
                    .map(violation -> violation.getPropertyPath().toString())
                    .collect(java.util.stream.Collectors.toSet());

            assertTrue(invalidFields.contains("fechaEvaluacion"));
            assertTrue(invalidFields.contains("fototipo"));
            assertTrue(invalidFields.contains("escalaGlogau"));
            assertTrue(invalidFields.contains("biotipoCutaneo"));
            assertTrue(invalidFields.contains("gradoAlteracion"));
            assertTrue(invalidFields.contains("gradoFlacidez"));
            assertTrue(invalidFields.contains("zonasATratar"));
        }
    }

    @Test
    void completarFechaActualCuandoNoSeEnvio() {
        EvaluacionRequestDTO request = new EvaluacionRequestDTO(
                null,
                FototipoFitzpatrick.TIPO_III,
                EscalaGlogau.GRADO_II,
                BiotipoCutaneo.MIXTA,
                GradoAlteracion.LEVE,
                null,
                GradoFlacidez.SIN_FLACIDEZ,
                List.of(ZonaTratamiento.FRENTE),
                null,
                List.of(LesionCutanea.ACNE),
                SensibilidadPiel.PIEL_SENSIBILIZADA,
                List.of("Hidratación")
        );

        assertEquals(LocalDate.now(), request.toModel().getFechaEvaluacion());
        assertEquals(List.of(LesionCutanea.ACNE), request.toModel().getLesionesPiel());
        assertEquals(SensibilidadPiel.PIEL_SENSIBILIZADA, request.toModel().getSensibilidadPiel());
        assertEquals(List.of("Hidratación"), request.toModel().getObjetivos());
    }
}
