package com.innovabeauty.repository;

import com.innovabeauty.model.SkinReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkinReportRepository extends JpaRepository<SkinReport, Long> {
    List<SkinReport> findByUserIdOrderByScannedAtDesc(Long userId);
}
