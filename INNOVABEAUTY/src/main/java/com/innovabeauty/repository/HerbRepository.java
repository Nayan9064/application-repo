package com.innovabeauty.repository;

import com.innovabeauty.model.Herb;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HerbRepository extends JpaRepository<Herb, Long> {
    Optional<Herb> findByNameIgnoreCase(String name);
    List<Herb> findBySuitableSkinTypesContainingIgnoreCase(String skinType);
}
