package com.innovabeauty.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ingredients")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Ingredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(length = 1000)
    private String purpose;

    private Integer safetyRating; // e.g., 1-10 (EWG style)
    private Integer comedogenicRating; // e.g., 0-5

    private Boolean sensitiveSkinSafety;
    private Boolean acneSafety;
    private Boolean pregnancySafety;
    
    private Boolean vegan;
    private Boolean crueltyFree;
    
    private Boolean hasParabens;
    private Boolean hasSulfates;
    private Boolean hasAlcohol;
    private Boolean hasFragrance;
    private Boolean hasSilicone;

    @Column(length = 1000)
    private String sideEffects;
}
