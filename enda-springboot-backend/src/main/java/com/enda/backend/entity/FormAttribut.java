package com.enda.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.UUID;

@Entity
@Getter
@Setter
public class FormAttribut {

    @Id
    @GeneratedValue
    private UUID id;

    private UUID formId;
    private UUID attributId;
    private Integer ordre;
}