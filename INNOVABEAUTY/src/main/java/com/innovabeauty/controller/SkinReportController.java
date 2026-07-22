package com.innovabeauty.controller;

import com.innovabeauty.model.SkinReport;
import com.innovabeauty.repository.SkinReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skin-reports")
public class SkinReportController {

    @Autowired
    private SkinReportRepository skinReportRepository;

    @GetMapping
    public ResponseEntity<List<SkinReport>> getAllReports() {
        return ResponseEntity.ok(skinReportRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<SkinReport> saveReport(@RequestBody SkinReport report) {
        return ResponseEntity.ok(skinReportRepository.save(report));
    }
}
