package com.enda.backend.service;

import com.enda.backend.dto.FieldDTO;
import com.enda.backend.dto.FormFullResponse;
import com.enda.backend.dto.FormResponse;
import com.enda.backend.dto.FormSaveRequest;
import com.enda.backend.entity.AttributDefinition;
import com.enda.backend.entity.Canal;
import com.enda.backend.entity.FormAttribut;
import com.enda.backend.entity.FormDefinition;
import com.enda.backend.repository.AttributDefinitionRepository;
import com.enda.backend.repository.FormAttributRepository;
import com.enda.backend.repository.FormDefinitionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FormService {

    private final FormDefinitionRepository formDefinitionRepository;
    private final AttributDefinitionRepository attributDefinitionRepository;
    private final FormAttributRepository formAttributRepository;
    private final ObjectMapper objectMapper;

    @Transactional
    public FormResponse creerForm(FormSaveRequest request) {
        FormDefinition form = new FormDefinition();
        form.setCanal(Canal.valueOf(request.getCanal()));
        form.setLien(UUID.randomUUID().toString());

        for (FieldDTO f : request.getFields()) {
            if ("title".equals(f.getType())) form.setTitre(f.getLabel());
            if ("description".equals(f.getType())) form.setDescription(f.getLabel());
        }
        form = formDefinitionRepository.save(form);

        int ordre = 0;
        for (FieldDTO f : request.getFields()) {
            if ("title".equals(f.getType()) || "description".equals(f.getType())) continue;

            AttributDefinition attribut = construireAttribut(f, ordre);
            attribut = attributDefinitionRepository.save(attribut);

            FormAttribut liaison = new FormAttribut();
            liaison.setFormId(form.getId());
            liaison.setAttributId(attribut.getId());
            liaison.setOrdre(ordre);
            formAttributRepository.save(liaison);

            ordre++;
        }

        return new FormResponse(form.getId(), form.getLien());
    }

    @Transactional
    public FormResponse updateForm(UUID id, FormSaveRequest request) {
        FormDefinition form = formDefinitionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formulaire introuvable"));

        // lien volontairement inchangé — modifier un form ne doit pas casser les liens déjà partagés
        form.setCanal(Canal.valueOf(request.getCanal()));

        for (FieldDTO f : request.getFields()) {
            if ("title".equals(f.getType())) form.setTitre(f.getLabel());
            if ("description".equals(f.getType())) form.setDescription(f.getLabel());
        }
        form = formDefinitionRepository.save(form);

        // Remplacement complet de la config de champs. Les DemandeAttributValeur déjà
        // soumises gardent leur ancien attributId — elles deviennent orphelines de la
        // config vivante, ce qui est ok car ce sont des snapshots historiques, pas des
        // pointeurs qui doivent rester résolubles contre la config actuelle.
        List<FormAttribut> anciennesLiaisons = formAttributRepository.findByFormIdOrderByOrdre(form.getId());
        for (FormAttribut liaison : anciennesLiaisons) {
            attributDefinitionRepository.deleteById(liaison.getAttributId());
        }
        formAttributRepository.deleteAll(anciennesLiaisons);

        int ordre = 0;
        for (FieldDTO f : request.getFields()) {
            if ("title".equals(f.getType()) || "description".equals(f.getType())) continue;

            AttributDefinition attribut = construireAttribut(f, ordre);
            attribut = attributDefinitionRepository.save(attribut);

            FormAttribut liaison = new FormAttribut();
            liaison.setFormId(form.getId());
            liaison.setAttributId(attribut.getId());
            liaison.setOrdre(ordre);
            formAttributRepository.save(liaison);

            ordre++;
        }

        return new FormResponse(form.getId(), form.getLien());
    }

    public FormFullResponse getFormByLien(String lien) {
        FormDefinition form = formDefinitionRepository.findByLien(lien)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formulaire introuvable"));

        List<AttributDefinition> attributs = formAttributRepository.findByFormIdOrderByOrdre(form.getId())
                .stream()
                .map(l -> attributDefinitionRepository.findById(l.getAttributId()).orElse(null))
                .filter(Objects::nonNull)
                .toList();

        return new FormFullResponse(form, attributs);
    }

    public FormDefinition getFormEntityByLien(String lien) {
        return formDefinitionRepository.findByLien(lien)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formulaire introuvable"));
    }

    public List<FormDefinition> listForms() {
        return formDefinitionRepository.findAll();
    }

    @Transactional
    public void deleteForm(UUID id) {
        List<FormAttribut> liaisons = formAttributRepository.findByFormIdOrderByOrdre(id);
        for (FormAttribut liaison : liaisons) {
            attributDefinitionRepository.deleteById(liaison.getAttributId());
        }
        formAttributRepository.deleteAll(liaisons);
        formDefinitionRepository.deleteById(id);
    }

    private AttributDefinition construireAttribut(FieldDTO f, int ordre) {
        AttributDefinition attribut = new AttributDefinition();
        attribut.setNomAttribut(f.getLabel());
        attribut.setTypeAttribut(f.getType());
        attribut.setObligatoire(Boolean.TRUE.equals(f.getRequired()));
        attribut.setArabicLabel(f.getArabicLabel());
        attribut.setPlaceholder(f.getPlaceholder());
        attribut.setPlaceholderEnabled(Boolean.TRUE.equals(f.getPlaceholderEnabled()));
        attribut.setOrdre(ordre);

        if (f.getOptions() != null) {
            try {
                attribut.setOptionsJson(objectMapper.writeValueAsString(f.getOptions()));
            } catch (Exception e) {
                attribut.setOptionsJson("[]");
            }
        }
        return attribut;
    }
}