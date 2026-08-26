package com.enda.backend.repository;

import com.enda.backend.entity.AttributDefinition;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AttributDefinitionRepository extends JpaRepository<AttributDefinition, UUID> {
}
