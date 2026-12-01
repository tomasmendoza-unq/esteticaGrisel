package com.estetica.grisel.features.sesiones.dto.request;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertTrue;

class SesionRequestDTOTest {

    @Test
    void rechazaProcedimientosEnBlancoYFechaFutura() {
        SesionRequestDTO request = new SesionRequestDTO(
                LocalDate.now().plusDays(1),
                " ",
                null,
                null,
                null
        );

        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            Set<String> invalidFields = validator.validate(request).stream()
                    .map(violation -> violation.getPropertyPath().toString())
                    .collect(java.util.stream.Collectors.toSet());

            assertTrue(invalidFields.contains("procedimientosRealizados"));
            assertTrue(invalidFields.contains("fechaSesion"));
        }
    }
}
