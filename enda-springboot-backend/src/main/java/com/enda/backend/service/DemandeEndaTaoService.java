package com.enda.backend.service;

import com.enda.backend.entity.DemandeEndaTao;
import com.enda.backend.repository.DemandeEndaTaoRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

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
}
