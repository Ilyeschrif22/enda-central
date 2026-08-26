package com.enda.backend.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter @Setter
public class FieldDTO {
    private String type;
    private String label;
    private String arabicLabel;
    private Boolean required;
    private Boolean placeholderEnabled;
    private String placeholder;
    private List<String> options;
}
