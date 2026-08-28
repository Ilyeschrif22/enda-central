package com.enda.backend.service;

import com.enda.backend.entity.DemandeEndaTao;
import com.enda.backend.repository.DemandeEndaTaoRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DemandeEndaTaoService {

    private final DemandeEndaTaoRepository demandeEndaTaoRepository;

    public DemandeEndaTao create(@Valid DemandeEndaTao demande) {
        return demandeEndaTaoRepository.save(demande);
    }

    public List<DemandeEndaTao> findAll() {
        return demandeEndaTaoRepository.findAll();
    }

    public DemandeEndaTao findById(UUID id) {
        return demandeEndaTaoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Demande EndaTao introuvable avec l'id : " + id));
    }
}
