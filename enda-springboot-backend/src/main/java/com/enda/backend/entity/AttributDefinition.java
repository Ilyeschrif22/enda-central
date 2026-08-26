package com.enda.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.UUID;

@Entity
@Getter
@Setter
public class AttributDefinition {

    @Id
    @GeneratedValue
    private UUID id;

    private String nomAttribut;
    private String typeAttribut;
    private boolean obligatoire;

    private String arabicLabel;
    private String placeholder;
    private boolean placeholderEnabled;

    @Column(length = 2000)
    private String optionsJson;

    private Integer ordre;
}