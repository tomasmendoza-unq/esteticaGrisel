package com.estetica.grisel.features.sesiones.service;

import com.estetica.grisel.core.exception.domain.ResourceNotFoundException;
import com.estetica.grisel.features.sesiones.contracts.SesionFotoDataService;
import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.features.sesiones.domain.SesionFoto;
import com.estetica.grisel.features.sesiones.persistence.SesionDAOSQL;
import com.estetica.grisel.features.sesiones.persistence.SesionFotoRepository;
import com.estetica.grisel.features.sesiones.storage.MediaStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SesionFotoServiceImpl implements SesionFotoDataService {

    private static final long MAX_FILE_SIZE_BYTES = 15L * 1024 * 1024;
    private static final int MAX_FOTOS_POR_SESION = 10;
    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/webp",
            "image/jpeg",
            "image/png"
    );

    private final SesionDAOSQL sesionDAOSQL;
    private final SesionFotoRepository sesionFotoRepository;
    private final MediaStorageService mediaStorageService;

    @Override
    @Transactional
    public SesionFoto upload(UUID sesionId, MultipartFile file, String etiqueta) throws IOException {
        Sesion sesion = sesionDAOSQL.findById(sesionId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Sesión no encontrada con id: " + sesionId
                ));
        validateFile(file);

        long fotosExistentes = sesionFotoRepository.countBySesion_Id(sesionId);
        if (fotosExistentes >= MAX_FOTOS_POR_SESION) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Una sesión no puede tener más de " + MAX_FOTOS_POR_SESION + " fotos"
            );
        }

        String normalizedLabel = normalizeLabel(etiqueta);
        String contentType = file.getContentType();
        String objectKey = "pacientes/%s/sesiones/%s/%s.webp".formatted(
                sesion.getPaciente().getId(),
                sesion.getId(),
                UUID.randomUUID()
        );
        String url = mediaStorageService.upload(objectKey, file.getBytes(), contentType);
        SesionFoto foto = SesionFoto.builder()
                .sesion(sesion)
                .objectKey(objectKey)
                .url(url)
                .etiqueta(normalizedLabel)
                .orden(Math.toIntExact(fotosExistentes))
                .build();

        try {
            return sesionFotoRepository.saveAndFlush(foto);
        } catch (DataAccessException persistenceFailure) {
            try {
                mediaStorageService.delete(objectKey);
            } catch (RuntimeException cleanupFailure) {
                persistenceFailure.addSuppressed(cleanupFailure);
            }
            throw persistenceFailure;
        }
    }

    @Override
    @Transactional
    public void delete(UUID sesionId, UUID fotoId) {
        SesionFoto foto = sesionFotoRepository.findByIdAndSesion_Id(fotoId, sesionId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Foto no encontrada con id: " + fotoId + " para sesión: " + sesionId
                ));
        mediaStorageService.delete(foto.getObjectKey());
        sesionFotoRepository.delete(foto);
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El archivo no puede estar vacío"
            );
        }
        if (file.getSize() > MAX_FILE_SIZE_BYTES) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El archivo no puede superar los 15 MB"
            );
        }
        if (!ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "El archivo debe ser una imagen válida"
            );
        }
    }

    private String normalizeLabel(String etiqueta) {
        if (etiqueta == null || etiqueta.isBlank()) {
            return null;
        }
        String normalized = etiqueta.trim();
        if (normalized.length() > 100) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "La etiqueta no puede superar los 100 caracteres"
            );
        }
        return normalized;
    }
}
