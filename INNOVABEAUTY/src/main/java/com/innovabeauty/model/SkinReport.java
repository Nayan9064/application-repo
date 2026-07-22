package com.innovabeauty.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "skin_reports")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SkinReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private Integer skinScore;
    private Integer skinAge;
    private String skinType;
    private String hydrationLevel;
    private String oilLevel;

    @ElementCollection
    private List<String> skinProblems;
    
    private String severity;

    @ElementCollection
    private List<String> possibleCauses;

    @ElementCollection
    private List<String> dailyRoutine;

    @ElementCollection
    private List<String> weeklyRoutine;

    @ElementCollection
    private List<String> ingredientsRecommended;

    @ElementCollection
    private List<String> ingredientsToAvoid;

    @ElementCollection
    private List<String> herbalRemedies;

    @ElementCollection
    private List<String> productSuggestions;

    @Column(updatable = false)
    private LocalDateTime scannedAt;

    @PrePersist
    protected void onCreate() {
        scannedAt = LocalDateTime.now();
    }
}
