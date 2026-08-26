package com.enda.backend.controller;

import com.enda.backend.dto.FormFullResponse;
import com.enda.backend.dto.FormResponse;
import com.enda.backend.dto.FormSaveRequest;
import com.enda.backend.entity.FormDefinition;
import com.enda.backend.service.FormService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/forms")
@RequiredArgsConstructor
public class FormController {

    private final FormService formService;

    @PostMapping
    public FormResponse creerForm(@RequestBody FormSaveRequest request) {
        return formService.creerForm(request);
    }

    @PutMapping("/id/{id}")
    public FormResponse updateForm(@PathVariable UUID id, @RequestBody FormSaveRequest request) {
        return formService.updateForm(id, request);
    }

    @GetMapping
    public List<FormDefinition> listForms() {
        return formService.listForms();
    }

    @GetMapping("/{lien}")
    public FormFullResponse getFormByLien(@PathVariable String lien) {
        return formService.getFormByLien(lien);
    }

    @DeleteMapping("/id/{id}")
    public void deleteForm(@PathVariable UUID id) {
        formService.deleteForm(id);
    }
}