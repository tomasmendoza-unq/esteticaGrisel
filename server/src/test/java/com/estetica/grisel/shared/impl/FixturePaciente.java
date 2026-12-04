package com.estetica.grisel.shared.impl;

import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import com.estetica.grisel.features.pacientes.domain.AnamnesisData;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.shared.Fixture;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;

@Component
public class FixturePaciente implements Fixture<Paciente, Paciente.PacienteBuilder> {

    @Autowired
    private PacienteDataService pacienteDataService;

    private final AtomicInteger sequence = new AtomicInteger(1);

    @Override
    public Paciente get() {
        return get(b -> {});
    }

    @Override
    public Paciente get(Consumer<Paciente.PacienteBuilder> customizer) {
        int index = sequence.getAndIncrement();
        Paciente.PacienteBuilder builder = Paciente.builder()
                .nombreApellido("Paciente Test " + index)
                .fechaNacimiento(LocalDate.of(1995, 4, 18))
                .telefono("116270" + String.format("%04d", index))
                .email("paciente" + index + "@test.com")
                .ocupacion("Diseñadora")
                .profesionalTratante("Grisel")
                .anamnesis(new AnamnesisData(
                        List.of("Tiroides"),
                        true,
                        "Levotiroxina 50mcg",
                        List.of(),
                        null,
                        false,
                        false,
                        "Piel sensible",
                        List.of(),
                        false,
                        false,
                        false,
                        null,
                        false,
                        false,
                        false,
                        false,
                        null,
                        false,
                        false,
                        null,
                        List.of(),
                        false,
                        false,
                        false
                ));

        customizer.accept(builder);
        return pacienteDataService.save(builder.build());
    }
}