package com.estetica.grisel.features.sesiones.controller;

import com.estetica.grisel.features.sesiones.contracts.SesionDataService;
import com.estetica.grisel.features.sesiones.domain.Sesion;
import com.estetica.grisel.features.sesiones.dto.request.SesionRequestDTO;
import com.estetica.grisel.features.sesiones.dto.response.SesionResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/pacientes/{pacienteId}/sesiones")
@RequiredArgsConstructor
public class SesionController {

    private final SesionDataService sesionDataService;

    @PostMapping
    public ResponseEntity<SesionResponseDTO> create(
            @PathVariable UUID pacienteId,
            @Valid @RequestBody SesionRequestDTO request
    ) {
        Sesion saved = sesionDataService.save(pacienteId, request.toModel());
        return ResponseEntity.status(HttpStatus.CREATED).body(SesionResponseDTO.from(saved));
    }

    @GetMapping
    public ResponseEntity<List<SesionResponseDTO>> findByPacienteId(@PathVariable UUID pacienteId) {
        List<SesionResponseDTO> response = sesionDataService.findByPacienteId(pacienteId).stream()
                .map(SesionResponseDTO::from)
                .toList();
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{sesionId}")
    public ResponseEntity<SesionResponseDTO> update(
            @PathVariable UUID pacienteId,
            @PathVariable UUID sesionId,
            @Valid @RequestBody SesionRequestDTO request
    ) {
        Sesion updated = sesionDataService.update(pacienteId, sesionId, request.toModel());
        return ResponseEntity.ok(SesionResponseDTO.from(updated));
    }
}
