package com.enda.backend.dto;

import com.enda.backend.entity.AttributDefinition;
import com.enda.backend.entity.FormDefinition;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class FormFullResponse {
    private FormDefinition form;
    private List<AttributDefinition> attributs;
}