package com.estetica.grisel.features.pacientes.annotations;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class DniValidator implements ConstraintValidator<ValidDNI, String> {

    private static final Pattern DNI_PATTERN = Pattern.compile("[0-9]{1,8}");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        return value == null || value.isBlank() || DNI_PATTERN.matcher(value).matches();
    }
}
