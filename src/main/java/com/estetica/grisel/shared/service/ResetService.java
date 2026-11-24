package com.estetica.grisel.shared.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ResetService {

    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void resetAll() {
        @SuppressWarnings("unchecked")
        List<String> tables = entityManager.createNativeQuery(
                "SELECT tablename FROM pg_tables WHERE schemaname = 'public'"
        ).getResultList();

        if (!tables.isEmpty()) {
            String joinedTables = String.join(", ", tables);
            entityManager.createNativeQuery("TRUNCATE TABLE " + joinedTables + " RESTART IDENTITY CASCADE")
                    .executeUpdate();
        }
    }
}