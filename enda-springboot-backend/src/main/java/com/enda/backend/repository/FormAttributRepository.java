package com.enda.backend.repository;

import com.enda.backend.entity.FormAttribut;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface FormAttributRepository extends JpaRepository<FormAttribut, UUID> {
    List<FormAttribut> findByFormIdOrderByOrdre(UUID formId);
}
