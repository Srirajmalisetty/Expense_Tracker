package com.expensetracker.controller;

import com.expensetracker.dto.CategorySummary;
import com.expensetracker.dto.MonthlySummary;
import com.expensetracker.model.User;
import com.expensetracker.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Protected REST endpoints for category pie-chart and monthly bar-chart data.
 * Called by: frontend/src/services/api.js (reportAPI) via /api/reports/**
 * Auth: Requires valid JWT (populated by security/JwtFilter.java).
 * Calls: service/ReportService.java
 */
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    /**
     * GET /api/reports/category?type=Expense
     */
    @GetMapping("/category")
    public ResponseEntity<List<CategorySummary>> getCategoryReport(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "Expense") String type) {

        List<CategorySummary> report = reportService.getCategoryReport(user.getId(), type);
        return ResponseEntity.ok(report);
    }

    /**
     * GET /api/reports/monthly
     */
    @GetMapping("/monthly")
    public ResponseEntity<List<MonthlySummary>> getMonthlyReport(
            @AuthenticationPrincipal User user) {

        List<MonthlySummary> report = reportService.getMonthlyReport(user.getId());
        return ResponseEntity.ok(report);
    }
}
