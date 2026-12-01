package com.estetica.grisel.shared.annotations;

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

@Target({ElementType.FIELD, ElementType.METHOD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@JacksonAnnotationsInside
@JsonSerialize(using = WhatsappUrl.WhatsappUrlSerializer.class)
public @interface WhatsappUrl {

    class WhatsappUrlSerializer extends ValueSerializer<String> {

        @Override
        public void serialize(String value, JsonGenerator gen, SerializationContext ctxt) throws JacksonException {
            if (value == null || value.isBlank()) {
                gen.writeNull();
                return;
            }
            String digits = value.replaceAll("\\D", "");
            if (digits.startsWith("0")) {
                digits = digits.substring(1);
            }
            if (!digits.startsWith("54")) {
                digits = "549" + digits;
            }
            gen.writeString("https://wa.me/" + digits);
        }
    }
}