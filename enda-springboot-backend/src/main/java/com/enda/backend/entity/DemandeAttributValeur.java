package com.enda.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
public class DemandeAttributValeur {
    @Id
    @GeneratedValue
    private UUID id;

    private UUID demandeId;
    private UUID attributId;

    @Column(length = 2000)
    private String valeur;
}