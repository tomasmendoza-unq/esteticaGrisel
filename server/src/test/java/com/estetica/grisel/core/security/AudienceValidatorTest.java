package com.estetica.grisel.core.security;

import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AudienceValidatorTest {

    private static final String EXPECTED_AUDIENCE = "https://api.esteticagrisel.com";
    private final AudienceValidator validator = new AudienceValidator(EXPECTED_AUDIENCE);

    @Test
    void acceptsTokenContainingExpectedAudience() {
        Jwt jwt = Jwt.withTokenValue("token")
                .header("alg", "RS256")
                .audience(List.of(EXPECTED_AUDIENCE, "other-api"))
                .build();

        assertFalse(validator.validate(jwt).hasErrors());
    }

    @Test
    void rejectsTokenWithoutExpectedAudience() {
        Jwt jwt = Jwt.withTokenValue("token")
                .header("alg", "RS256")
                .audience(List.of("other-api"))
                .build();

        assertTrue(validator.validate(jwt).hasErrors());
    }
}
