package com.enda.backend.controller;

import com.enda.backend.entity.DemandeClient;
import com.enda.backend.entity.FormDefinition;
import com.enda.backend.service.DemandeAttributService;
import com.enda.backend.service.DemandeClientService;
import com.enda.backend.service.FormService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/demandes-publiques")
@RequiredArgsConstructor
public class DemandePubliqueController {

    private final DemandeClientService demandeClientService;
    private final DemandeAttributService demandeAttributService;
    private final FormService formService;

    @PostMapping("/{lien}")
    public Map<String, Object> soumettre(@PathVariable String lien, @RequestBody Map<String, Object> valeurs) {
        FormDefinition form = formService.getFormEntityByLien(lien);

        DemandeClient demande = demandeClientService.creerDemande(valeurs, "Système", "Formulaire web");
        demandeAttributService.enregistrerValeursDynamiques(demande.getId(), valeurs, form.getId());

        return Map.of("demandeId", demande.getId());
    }
}