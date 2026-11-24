package com.estetica.grisel.core;

import org.testcontainers.postgresql.PostgreSQLContainer;

public final class ContainerPostgresql {

    private ContainerPostgresql() {
    }

    public static PostgreSQLContainer getContainer() {
        return new PostgreSQLContainer("postgres:17-alpine")
                .withDatabaseName("grisel-integration-test")
                .withUsername("postgres")
                .withPassword("root");
    }
}