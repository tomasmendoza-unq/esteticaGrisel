package com.estetica.grisel.features.pacientes.annotations;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DniValidatorTest {

    private final DniValidator validator = new DniValidator();

    @Test
    void acceptsOptionalValuesAndDnisUpToEightDigits() {
        assertTrue(validator.isValid(null, null));
        assertTrue(validator.isValid("", null));
        assertTrue(validator.isValid("1234567", null));
        assertTrue(validator.isValid("12345678", null));
    }

    @Test
    void rejectsMoreThanEightDigitsAndNonNumericValues() {
        assertFalse(validator.isValid("123456789", null));
        assertFalse(validator.isValid("12.345.678", null));
        assertFalse(validator.isValid("1234a678", null));
    }
}
