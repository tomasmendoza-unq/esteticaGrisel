package com.estetica.grisel.core;


import com.estetica.grisel.shared.impl.FixturePaciente;
import com.estetica.grisel.shared.service.ResetService;
import org.junit.jupiter.api.AfterEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.testcontainers.postgresql.PostgreSQLContainer;

@SpringBootTest
@Import({
        FixturePaciente.class,
        ResetService.class,
        TestMediaStorageConfiguration.class,
        TestSecurityConfiguration.class
})
@ActiveProfiles("test")
public abstract class BaseIntegrationTest {

    @ServiceConnection
    protected static final PostgreSQLContainer postgres = ContainerPostgresql.getContainer();

    static {
        postgres.start();
    }

    @Autowired
    protected ResetService resetService;

    @AfterEach
    void tearDown() {
        resetService.resetAll();
    }
}