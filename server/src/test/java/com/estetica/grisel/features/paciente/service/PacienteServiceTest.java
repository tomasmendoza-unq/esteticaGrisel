package com.estetica.grisel.features.paciente.service;

import com.estetica.grisel.core.BaseIntegrationTest;
import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import com.estetica.grisel.features.pacientes.domain.Paciente;

import com.estetica.grisel.shared.impl.FixturePaciente;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

public class PacienteServiceTest extends BaseIntegrationTest {

    @Autowired private PacienteDataService data;
    @Autowired private FixturePaciente fixturePaciente;

    @Test
    void listarPacientesOrdenadosAlfabeticamenteSinDistinguirMayusculas() {
        fixturePaciente.get(b -> b.nombreApellido("zoe Martínez"));
        fixturePaciente.get(b -> b.nombreApellido("Alberto Sosa"));
        fixturePaciente.get(b -> b.nombreApellido("beatriz Silva"));

        List<Paciente> result = data.findAll(null);

        assertEquals(3, result.size());
        assertEquals("Alberto Sosa", result.get(0).getNombreApellido());
        assertEquals("beatriz Silva", result.get(1).getNombreApellido());
        assertEquals("zoe Martínez", result.get(2).getNombreApellido());
    }

    @Test
    void buscarPacientesPorNombreOTelefono() {
        fixturePaciente.get(b -> b.nombreApellido("Camila Fernández").telefono("1162701111"));
        fixturePaciente.get(b -> b.nombreApellido("Lucía Torres").telefono("1162702222"));

        List<Paciente> porNombre = data.findAll("fernán");
        List<Paciente> porTelefono = data.findAll("2222");

        assertEquals(1, porNombre.size());
        assertEquals("Camila Fernández", porNombre.getFirst().getNombreApellido());
        assertEquals(1, porTelefono.size());
        assertEquals("Lucía Torres", porTelefono.getFirst().getNombreApellido());
    }

    @Test
    void obtenerPacientePorId() {
        Paciente guardado = fixturePaciente.get(b -> b.nombreApellido("Camila Fernández"));

        Paciente encontrado = data.findById(guardado.getId());

        assertEquals(guardado.getId(), encontrado.getId());
        assertEquals("Camila Fernández", encontrado.getNombreApellido());
    }

    @Test
    void lanzarExcepcionAlBuscarIdInexistente() {
        assertThrows(ResourceNotFoundException.class, () -> data.findById(UUID.randomUUID()));
    }

    @Test
    void actualizarPacienteSinDuplicarRegistros() {
        Paciente guardado = fixturePaciente.get(b -> b.nombreApellido("Camila Fernández"));

        Paciente cambios = Paciente.builder()
                .nombreApellido("Camila Fernández López")
                .telefono("1199998888")
                .build();

        Paciente actualizado = data.update(guardado.getId(), cambios);

        assertEquals(guardado.getId(), actualizado.getId());
        assertEquals("Camila Fernández López", actualizado.getNombreApellido());
        assertEquals(1, data.findAll(null).size());
    }

    @Test
    void bajaLogicaOcultaPacienteDeConsultas() {
        Paciente guardado = fixturePaciente.get();

        data.delete(guardado.getId());

        assertTrue(data.findAll(null).isEmpty());
        assertThrows(ResourceNotFoundException.class, () -> data.findById(guardado.getId()));
    }
}