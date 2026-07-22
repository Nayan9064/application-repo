package com.innovabeauty.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Table(name = "herbs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Herb {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(length = 1000)
    private String description;

    @ElementCollection
    private List<String> benefits;

    @ElementCollection
    private List<String> suitableSkinTypes;

    @Column(length = 1000)
    private String usageMethod;

    @ElementCollection
    private List<String> sideEffects;

    @ElementCollection
    private List<String> precautions;
}
