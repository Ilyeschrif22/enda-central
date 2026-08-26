package com.enda.backend.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter @Setter
public class FormSaveRequest {
    private String canal;
    private List<FieldDTO> fields;
}
