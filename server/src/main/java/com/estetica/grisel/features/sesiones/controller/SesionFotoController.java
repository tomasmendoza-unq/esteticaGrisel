package com.estetica.grisel.features.sesiones.controller;

import com.estetica.grisel.features.sesiones.contracts.SesionFotoDataService;
import com.estetica.grisel.features.sesiones.domain.SesionFoto;
import com.estetica.grisel.features.sesiones.dto.response.SesionFotoResponseDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@RestController
@RequestMapping("/sesiones/{sesionId}/fotos")
@RequiredArgsConstructor
public class SesionFotoController {

    private final SesionFotoDataService sesionFotoDataService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SesionFotoResponseDTO> upload(
            @PathVariable UUID sesionId,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "etiqueta", required = false) String etiqueta
    ) throws IOException {
        SesionFoto foto = sesionFotoDataService.upload(sesionId, file, etiqueta);
        return ResponseEntity.status(HttpStatus.CREATED).body(SesionFotoResponseDTO.from(foto));
    }

    @DeleteMapping("/{fotoId}")
    public ResponseEntity<Void> delete(
            @PathVariable UUID sesionId,
            @PathVariable UUID fotoId
    ) {
        sesionFotoDataService.delete(sesionId, fotoId);
        return ResponseEntity.noContent().build();
    }
}
