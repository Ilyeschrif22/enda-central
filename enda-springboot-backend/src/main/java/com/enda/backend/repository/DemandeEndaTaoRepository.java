package com.enda.backend.repository;

import com.enda.backend.entity.DemandeEndaTao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface DemandeEndaTaoRepository extends JpaRepository<DemandeEndaTao, UUID> {
}