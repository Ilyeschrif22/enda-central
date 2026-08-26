package com.enda.backend.service;

import com.enda.backend.entity.AttributDefinition;
import com.enda.backend.entity.DemandeAttributValeur;
import com.enda.backend.entity.FormAttribut;
import com.enda.backend.repository.AttributDefinitionRepository;
import com.enda.backend.repository.DemandeAttributValeurRepository;
import com.enda.backend.repository.FormAttributRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DemandeAttributService {

    private final DemandeAttributValeurRepository valeurRepository;
    private final FormAttributRepository formAttributRepository;
    private final AttributDefinitionRepository attributDefinitionRepository;

    @Transactional
    public void enregistrerValeursDynamiques(UUID demandeId, Map<String, Object> fields, UUID formId) {
        List<FormAttribut> liaisons = formAttributRepository.findByFormIdOrderByOrdre(formId);

        for (FormAttribut liaison : liaisons) {
            AttributDefinition attribut = attributDefinitionRepository
                    .findById(liaison.getAttributId())
                    .orElse(null);
            if (attribut == null) continue;

            Object val = fields.get(attribut.getNomAttribut());
            if (val == null) continue;

            DemandeAttributValeur dav = new DemandeAttributValeur();
            dav.setDemandeId(demandeId);
            dav.setAttributId(liaison.getAttributId());
            dav.setValeur(String.valueOf(val));
            valeurRepository.save(dav);
        }
    }

    public Map<String, Object> reconstituerValeurs(UUID demandeId) {
        Map<String, Object> result = new HashMap<>();

        for (DemandeAttributValeur v : valeurRepository.findByDemandeId(demandeId)) {
            attributDefinitionRepository.findById(v.getAttributId())
                    .ifPresent(attribut -> result.put(attribut.getNomAttribut(), v.getValeur()));
        }

        return result;
    }
}