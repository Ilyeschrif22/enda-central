package com.enda.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.UUID;

@Entity
@Getter
@Setter
public class Agence {

    @Id
    @GeneratedValue
    @JdbcTypeCode(SqlTypes.CHAR)
    private UUID id;

    @NotBlank
    @Column(nullable = false)
    private String region;

    @NotBlank
    @Column(nullable = false)
    private String gouvernorat;

    @NotBlank
    @Column(nullable = false)
    private String delegation;

    @NotBlank
    @Column(nullable = false)
    private String agence;
}
