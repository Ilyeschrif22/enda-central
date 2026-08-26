package com.enda.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import java.util.UUID;

@Getter @AllArgsConstructor
public class FormResponse {
    private UUID formId;
    private String lien;
}