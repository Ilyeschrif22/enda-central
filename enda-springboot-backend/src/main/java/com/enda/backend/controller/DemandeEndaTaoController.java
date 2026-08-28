package com.enda.backend.controller;

import com.enda.backend.entity.DemandeEndaTao;
import com.enda.backend.service.DemandeEndaTaoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/demandes-enda-tao")
@RequiredArgsConstructor
public class DemandeEndaTaoController {

    private final DemandeEndaTaoService demandeEndaTaoService;

    @GetMapping
    public List<DemandeEndaTao> findAll() {
        return demandeEndaTaoService.findAll();
    }

    @GetMapping("/{id}")
    public DemandeEndaTao findById(@PathVariable UUID id) {
        return demandeEndaTaoService.findById(id);
    }

    @PostMapping
    public ResponseEntity<DemandeEndaTao> create(@Valid @RequestBody DemandeEndaTao demande) {
        DemandeEndaTao saved = demandeEndaTaoService.create(demande);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
