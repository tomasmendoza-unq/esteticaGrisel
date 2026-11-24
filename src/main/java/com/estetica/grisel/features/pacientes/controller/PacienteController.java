package com.estetica.grisel.features.pacientes.controller;

import com.estetica.grisel.features.pacientes.contracts.PacienteDataService;
import com.estetica.grisel.features.pacientes.domain.Paciente;
import com.estetica.grisel.features.pacientes.dto.request.PacienteRequestDTO;
import com.estetica.grisel.features.pacientes.dto.response.PacienteResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/pacientes")
@RequiredArgsConstructor
public class PacienteController {

    private final PacienteDataService pacienteDataService;

    @GetMapping
    public ResponseEntity<List<PacienteResponseDTO>> findAll(@RequestParam(required = false) String q) {
        List<PacienteResponseDTO> response = pacienteDataService.findAll(q).stream()
                .map(PacienteResponseDTO::from)
                .toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PacienteResponseDTO> findById(@PathVariable UUID id) {
        Paciente paciente = pacienteDataService.findById(id);
        return ResponseEntity.ok(PacienteResponseDTO.from(paciente));
    }

    @PostMapping
    public ResponseEntity<PacienteResponseDTO> create(@Valid @RequestBody PacienteRequestDTO request) {
        Paciente saved = pacienteDataService.save(request.toModel());
        return ResponseEntity.status(HttpStatus.CREATED).body(PacienteResponseDTO.from(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PacienteResponseDTO> update(
            @PathVariable UUID id,
            @Valid @RequestBody PacienteRequestDTO request
    ) {
        Paciente updated = pacienteDataService.update(id, request.toModel());
        return ResponseEntity.ok(PacienteResponseDTO.from(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        pacienteDataService.delete(id);
        return ResponseEntity.noContent().build();
    }

}