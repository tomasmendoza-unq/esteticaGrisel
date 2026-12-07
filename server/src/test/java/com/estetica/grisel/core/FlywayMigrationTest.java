package com.estetica.grisel.core;

import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.testcontainers.postgresql.PostgreSQLContainer;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class FlywayMigrationTest {

    private static final PostgreSQLContainer POSTGRES = ContainerPostgresql.getContainer();

    static {
        POSTGRES.start();
    }

    @Test
    void migratesEmptyDatabaseToCurrentSchema() throws Exception {
        String schema = "fresh_install";
        Flyway flyway = createFlyway(schema);

        flyway.migrate();

        try (Connection connection = connect();
             Statement statement = connection.createStatement()) {
            assertTableExists(statement, schema, "pacientes");
            assertTableExists(statement, schema, "evaluaciones_cosmetologicas");
            assertTableExists(statement, schema, "sesiones");
            assertTableExists(statement, schema, "sesion_fotos");

            UUID pacienteId = UUID.randomUUID();
            statement.executeUpdate("""
                    INSERT INTO %s.pacientes
                        (id, created_at, updated_at, nombre_apellido, telefono, activo)
                    VALUES
                        ('%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'Paciente Test', '1122334455', TRUE)
                    """.formatted(schema, pacienteId));
            statement.executeUpdate("""
                    INSERT INTO %s.evaluaciones_cosmetologicas
                        (id, created_at, updated_at, paciente_id, fecha_evaluacion, fototipo,
                         escala_glogau, biotipo_cutaneo, grado_alteracion, grado_flacidez, zonas_a_tratar)
                    VALUES
                        ('%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, '%s', CURRENT_DATE, 'TIPO_I',
                         'GRADO_I', 'SECA_HIDRATADA', 'SIN_ALTERACION', 'SIN_FLACIDEZ', '["BRAZOS"]'::jsonb)
                    """.formatted(schema, UUID.randomUUID(), pacienteId));

            assertEquals(1, countRows(statement, schema, "evaluaciones_cosmetologicas"));
        }
    }

    @Test
    void baselinesExistingSchemaWithoutLosingDataAndAppliesLegacyFixes() throws Exception {
        String schema = "legacy_install";
        createLegacySchema(schema);

        Flyway flyway = createFlyway(schema);
        flyway.migrate();

        try (Connection connection = connect();
             Statement statement = connection.createStatement()) {
            assertEquals(1, countRows(statement, schema, "pacientes"));
            assertEquals(1, countRows(statement, schema, "evaluaciones_cosmetologicas"));
            assertTableExists(statement, schema, "sesion_fotos");
            assertColumnExists(statement, schema, "pacientes", "domicilio");
            assertColumnExists(statement, schema, "evaluaciones_cosmetologicas", "lesiones_piel");
            assertColumnExists(statement, schema, "evaluaciones_cosmetologicas", "sensibilidad_piel");
            assertColumnExists(statement, schema, "evaluaciones_cosmetologicas", "objetivos");
            assertColumnDoesNotExist(statement, schema, "pacientes", "dni");

            UUID pacienteId = UUID.randomUUID();
            statement.executeUpdate("""
                    INSERT INTO %s.pacientes
                        (id, created_at, updated_at, nombre_apellido, telefono, activo)
                    VALUES
                        ('%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'Paciente Nuevo', '1199887766', TRUE)
                    """.formatted(schema, pacienteId));
            statement.executeUpdate("""
                    INSERT INTO %s.evaluaciones_cosmetologicas
                        (id, created_at, updated_at, paciente_id, fecha_evaluacion, fototipo,
                         escala_glogau, biotipo_cutaneo, grado_alteracion, grado_flacidez, zonas_a_tratar)
                    VALUES
                        ('%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, '%s', CURRENT_DATE, 'TIPO_I',
                         'GRADO_I', 'SECA_HIDRATADA', 'SIN_ALTERACION', 'SIN_FLACIDEZ', '["BRAZOS"]'::jsonb)
                    """.formatted(schema, UUID.randomUUID(), pacienteId));
        }
    }

    private Flyway createFlyway(String schema) {
        return Flyway.configure()
                .dataSource(POSTGRES.getJdbcUrl(), POSTGRES.getUsername(), POSTGRES.getPassword())
                .schemas(schema)
                .defaultSchema(schema)
                .baselineOnMigrate(true)
                .baselineVersion("3")
                .locations("classpath:db/migration")
                .load();
    }

    private void createLegacySchema(String schema) throws Exception {
        try (Connection connection = connect();
             Statement statement = connection.createStatement()) {
            statement.execute("CREATE SCHEMA " + schema);
            statement.execute("""
                    CREATE TABLE %s.pacientes (
                        id UUID PRIMARY KEY,
                        created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        nombre_apellido VARCHAR(150) NOT NULL,
                        fecha_nacimiento DATE,
                        telefono VARCHAR(30) NOT NULL,
                        email VARCHAR(150),
                        ocupacion VARCHAR(120),
                        profesional_tratante VARCHAR(120),
                        anamnesis JSONB,
                        activo BOOLEAN NOT NULL,
                        dni VARCHAR(20)
                    )
                    """.formatted(schema));
            statement.execute("""
                    CREATE TABLE %s.evaluaciones_cosmetologicas (
                        id UUID PRIMARY KEY,
                        created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        paciente_id UUID NOT NULL REFERENCES %s.pacientes (id),
                        fecha_evaluacion DATE NOT NULL,
                        fototipo VARCHAR(255) NOT NULL,
                        escala_glogau VARCHAR(255) NOT NULL,
                        biotipo_cutaneo VARCHAR(255) NOT NULL
                            CONSTRAINT evaluaciones_cosmetologicas_biotipo_cutaneo_check
                            CHECK (biotipo_cutaneo IN (
                                'EUDERMICA', 'SECA_ALIPICA', 'SECA_DESHIDRATADA',
                                'GRASA_SEBORREICA', 'GRASA_DESHIDRATADA', 'MIXTA', 'SENSIBLE'
                            )),
                        grado_alteracion VARCHAR(255) NOT NULL,
                        detalle_alteracion VARCHAR(500),
                        grado_flacidez VARCHAR(255) NOT NULL,
                        zonas_a_tratar JSONB NOT NULL,
                        observaciones TEXT
                    )
                    """.formatted(schema, schema));
            statement.execute("""
                    CREATE TABLE %s.sesiones (
                        id UUID PRIMARY KEY,
                        created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
                        paciente_id UUID NOT NULL REFERENCES %s.pacientes (id),
                        fecha_sesion DATE NOT NULL,
                        procedimientos_realizados TEXT NOT NULL,
                        productos_aplicados TEXT,
                        sugerencias_domiciliarias TEXT,
                        observaciones TEXT
                    )
                    """.formatted(schema, schema));
            statement.execute("""
                    INSERT INTO %s.pacientes
                        (id, created_at, updated_at, nombre_apellido, telefono, activo)
                    VALUES
                        ('%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'Paciente Existente', '1122334455', TRUE)
                    """.formatted(schema, UUID.randomUUID()));
            statement.execute("""
                    INSERT INTO %s.evaluaciones_cosmetologicas
                        (id, created_at, updated_at, paciente_id, fecha_evaluacion, fototipo,
                         escala_glogau, biotipo_cutaneo, grado_alteracion, grado_flacidez, zonas_a_tratar)
                    SELECT '%s', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, id, CURRENT_DATE, 'TIPO_I',
                           'GRADO_I', 'EUDERMICA', 'SIN_ALTERACION', 'SIN_FLACIDEZ', '["BRAZOS"]'::jsonb
                    FROM %s.pacientes
                    """.formatted(schema, UUID.randomUUID(), schema));
        }
    }

    private Connection connect() throws Exception {
        return DriverManager.getConnection(
                POSTGRES.getJdbcUrl(),
                POSTGRES.getUsername(),
                POSTGRES.getPassword()
        );
    }

    private void assertTableExists(Statement statement, String schema, String table) throws Exception {
        try (ResultSet result = statement.executeQuery("""
                SELECT COUNT(*) FROM information_schema.tables
                WHERE table_schema = '%s' AND table_name = '%s'
                """.formatted(schema, table))) {
            assertTrue(result.next());
            assertEquals(1, result.getInt(1));
        }
    }

    private void assertColumnExists(
            Statement statement,
            String schema,
            String table,
            String column
    ) throws Exception {
        assertEquals(1, countColumns(statement, schema, table, column));
    }

    private void assertColumnDoesNotExist(
            Statement statement,
            String schema,
            String table,
            String column
    ) throws Exception {
        assertEquals(0, countColumns(statement, schema, table, column));
    }

    private int countColumns(Statement statement, String schema, String table, String column)
            throws Exception {
        try (ResultSet result = statement.executeQuery("""
                SELECT COUNT(*) FROM information_schema.columns
                WHERE table_schema = '%s' AND table_name = '%s' AND column_name = '%s'
                """.formatted(schema, table, column))) {
            assertTrue(result.next());
            return result.getInt(1);
        }
    }

    private int countRows(Statement statement, String schema, String table) throws Exception {
        try (ResultSet result = statement.executeQuery(
                "SELECT COUNT(*) FROM " + schema + "." + table
        )) {
            assertTrue(result.next());
            return result.getInt(1);
        }
    }
}
