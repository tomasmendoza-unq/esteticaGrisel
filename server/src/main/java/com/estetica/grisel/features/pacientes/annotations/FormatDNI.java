package com.estetica.grisel.features.pacientes.annotations;

import com.fasterxml.jackson.annotation.JacksonAnnotationsInside;
import tools.jackson.core.JacksonException;
import tools.jackson.core.JsonGenerator;
import tools.jackson.databind.SerializationContext;
import tools.jackson.databind.ValueSerializer;
import tools.jackson.databind.annotation.JsonSerialize;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.util.Locale;

@Target({ElementType.FIELD, ElementType.METHOD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@JacksonAnnotationsInside
@JsonSerialize(using = FormatDNI.DniSerializer.class)
public @interface FormatDNI {

    class DniSerializer extends ValueSerializer<String> {

        private static final DecimalFormat FORMATTER = new DecimalFormat(
                "#,###",
                DecimalFormatSymbols.getInstance(Locale.of("es", "AR"))
        );

        @Override
        public void serialize(String value, JsonGenerator gen, SerializationContext ctxt) throws JacksonException {
            if (value == null || value.isBlank()) {
                gen.writeNull();
                return;
            }
            String digits = value.replaceAll("\\D", "");
            if (digits.isEmpty()) {
                gen.writeString(value);
                return;
            }
            gen.writeString(FORMATTER.format(Long.parseLong(digits)));
        }
    }
}