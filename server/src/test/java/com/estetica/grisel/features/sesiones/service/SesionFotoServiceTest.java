package com.estetica.grisel.features.sesiones.service;

import com.estetica.grisel.core.BaseIntegrationTest;
import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.features.sesiones.contracts.SesionDataService;
import com.estetica.grisel.features.sesiones.contracts.SesionFotoDataService;
import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.features.sesiones.domain.SesionFoto;
import com.estetica.grisel.features.sesiones.dto.response.SesionResponseDTO;
import com.estetica.grisel.features.sesiones.persistence.SesionFotoRepository;
import com.estetica.grisel.features.sesiones.storage.MediaStorageService;
import com.estetica.grisel.shared.impl.FixturePaciente;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class SesionFotoServiceTest extends BaseIntegrationTest {

    @Autowired
    private SesionFotoDataService sesionFotoDataService;

    @Autowired
    private SesionFotoRepository sesionFotoRepository;

    @Autowired
    private SesionDataService sesionDataService;

    @Autowired
    private FixturePaciente fixturePaciente;

    @MockitoBean
    private MediaStorageService mediaStorageService;

    @Test
    void subirFotoValidaPersisteMetadataYLaIncluyeEnElHistorial() throws Exception {
        Sesion sesion = crearSesion();
        byte[] content = {1, 2, 3};
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "rostro.webp",
                "image/webp",
                content
        );
        when(mediaStorageService.upload(anyString(), any(byte[].class), eq("image/webp")))
                .thenReturn("https://pub.example.test/foto.webp");

        SesionFoto foto = sesionFotoDataService.upload(sesion.getId(), file, "  Antes  ");

        assertEquals("Antes", foto.getEtiqueta());
        assertEquals("https://pub.example.test/foto.webp", foto.getUrl());
        assertTrue(foto.getObjectKey().startsWith(
                "pacientes/%s/sesiones/%s/".formatted(sesion.getPaciente().getId(), sesion.getId())
        ));
        assertTrue(foto.getObjectKey().endsWith(".webp"));
        assertEquals(1, sesionFotoRepository.countBySesion_Id(sesion.getId()));

        Sesion persistedSesion = sesionDataService.findByPacienteId(sesion.getPaciente().getId()).getFirst();
        SesionResponseDTO response = SesionResponseDTO.from(persistedSesion);
        assertEquals(1, response.fotos().size());
        assertEquals(foto.getId(), response.fotos().getFirst().id());
        assertNotNull(response.fotos().getFirst().createdAt());
        verify(mediaStorageService).upload(foto.getObjectKey(), content, "image/webp");
    }

    @Test
    void rechazaArchivoVacioYMimeNoSoportado() {
        Sesion sesion = crearSesion();
        MockMultipartFile empty = new MockMultipartFile(
                "file",
                "empty.webp",
                "image/webp",
                new byte[0]
        );
        MockMultipartFile unsupported = new MockMultipartFile(
                "file",
                "animation.gif",
                "image/gif",
                new byte[]{1}
        );

        ResponseStatusException emptyError = assertThrows(
                ResponseStatusException.class,
                () -> sesionFotoDataService.upload(sesion.getId(), empty, null)
        );
        ResponseStatusException mimeError = assertThrows(
                ResponseStatusException.class,
                () -> sesionFotoDataService.upload(sesion.getId(), unsupported, null)
        );

        assertEquals(HttpStatus.BAD_REQUEST, emptyError.getStatusCode());
        assertEquals(HttpStatus.BAD_REQUEST, mimeError.getStatusCode());
    }

    @Test
    void devuelve404SiLaSesionNoExiste() {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "rostro.webp",
                "image/webp",
                new byte[]{1}
        );

        assertThrows(
                ResourceNotFoundException.class,
                () -> sesionFotoDataService.upload(UUID.randomUUID(), file, null)
        );
    }

    @Test
    void rechazaMasDeDiezFotosPorSesion() throws Exception {
        Sesion sesion = crearSesion();
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "rostro.webp",
                "image/webp",
                new byte[]{1}
        );
        when(mediaStorageService.upload(anyString(), any(byte[].class), eq("image/webp")))
                .thenAnswer(invocation -> "https://pub.example.test/" + invocation.getArgument(0));

        for (int i = 0; i < 10; i++) {
            sesionFotoDataService.upload(sesion.getId(), file, null);
        }

        ResponseStatusException error = assertThrows(
                ResponseStatusException.class,
                () -> sesionFotoDataService.upload(sesion.getId(), file, null)
        );

        assertEquals(HttpStatus.BAD_REQUEST, error.getStatusCode());
        assertEquals(10, sesionFotoRepository.countBySesion_Id(sesion.getId()));
    }

    @Test
    void eliminarFotoEliminaObjetoYRegistroDeBaseDeDatos() throws Exception {
        Sesion sesion = crearSesion();
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "rostro.webp",
                "image/webp",
                new byte[]{1}
        );
        when(mediaStorageService.upload(anyString(), any(byte[].class), eq("image/webp")))
                .thenReturn("https://pub.example.test/foto.webp");
        SesionFoto foto = sesionFotoDataService.upload(sesion.getId(), file, null);

        sesionFotoDataService.delete(sesion.getId(), foto.getId());

        assertFalse(sesionFotoRepository.existsById(foto.getId()));
        verify(mediaStorageService).delete(foto.getObjectKey());
    }

    private Sesion crearSesion() {
        Paciente paciente = fixturePaciente.get();
        return sesionDataService.save(
                paciente.getId(),
                Sesion.builder()
                        .fechaSesion(LocalDate.now())
                        .procedimientosRealizados("Limpieza facial")
                        .build()
        );
    }
}
