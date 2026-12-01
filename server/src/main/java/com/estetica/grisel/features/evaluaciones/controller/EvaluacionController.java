package com.estetica.grisel.features.evaluaciones.controller;

import com.estetica.grisel.features.evaluaciones.contracts.EvaluacionDataService;
import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import com.estetica.grisel.features.evaluaciones.dto.request.EvaluacionRequestDTO;
import com.estetica.grisel.features.evaluaciones.dto.response.EvaluacionResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/pacientes/{pacienteId}/evaluaciones")
@RequiredArgsConstructor
public class EvaluacionController {

    private final EvaluacionDataService evaluacionDataService;

    @PostMapping
    public ResponseEntity<EvaluacionResponseDTO> create(
            @PathVariable UUID pacienteId,
            @Valid @RequestBody EvaluacionRequestDTO request
    ) {
        EvaluacionCosmetologica saved = evaluacionDataService.save(pacienteId, request.toModel());
        return ResponseEntity.status(HttpStatus.CREATED).body(EvaluacionResponseDTO.from(saved));
    }

    @GetMapping
    public ResponseEntity<List<EvaluacionResponseDTO>> findByPacienteId(@PathVariable UUID pacienteId) {
        List<EvaluacionResponseDTO> response = evaluacionDataService.findByPacienteId(pacienteId).stream()
                .map(EvaluacionResponseDTO::from)
                .toList();
        return ResponseEntity.ok(response);
    }
}
