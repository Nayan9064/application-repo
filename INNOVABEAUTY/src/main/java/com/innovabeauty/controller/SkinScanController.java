package com.innovabeauty.controller;

import com.innovabeauty.model.SkinReport;
import com.innovabeauty.repository.SkinReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/scan")
public class SkinScanController {

    @Autowired
    private SkinReportRepository skinReportRepository;

    @PostMapping("/analyze")
    public ResponseEntity<?> analyzeSkin(@RequestBody Map<String, String> payload) {
        String base64Image = payload.get("imageBase64");
        
        if (base64Image == null || base64Image.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "No image provided"));
        }

        // Simulating AI processing time
        try {
            Thread.sleep(2000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        List<String> issues = Arrays.asList("Mild Acne", "Slight redness", "Open pores");
        List<String> recommendedIngredients = Arrays.asList("Niacinamide", "Salicylic Acid", "Green Tea Extract");

        SkinReport report = SkinReport.builder()
                .skinScore(85)
                .skinAge(28)
                .hydrationLevel("62%")
                .skinType("Combination")
                .skinProblems(issues)
                .ingredientsRecommended(recommendedIngredients)
                .build();

        // Mocked AI Response
        return ResponseEntity.ok(Map.of(
            "score", report.getSkinScore(),
            "skinAge", report.getSkinAge(),
            "hydration", 62,
            "skinType", report.getSkinType(),
            "issues", report.getSkinProblems(),
            "recommendedIngredients", report.getIngredientsRecommended()
        ));
    }
}
