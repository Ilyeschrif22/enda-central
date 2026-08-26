package com.enda.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.UUID;

@Entity
@Getter
@Setter
public class FormDefinition {

    @Id
    @GeneratedValue
    private UUID id;

    private String lien;

    @Enumerated(EnumType.STRING)
    private Canal canal;

    private String titre;

    @Column(length = 2000)
    private String description;
}