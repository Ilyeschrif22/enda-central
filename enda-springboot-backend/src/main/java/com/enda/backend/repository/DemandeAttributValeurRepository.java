package com.enda.backend.repository;

import com.enda.backend.entity.DemandeAttributValeur;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DemandeAttributValeurRepository extends JpaRepository<DemandeAttributValeur, UUID> {
    List<DemandeAttributValeur> findByDemandeId(UUID demandeId);
}