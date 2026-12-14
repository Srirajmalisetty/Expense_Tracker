package com.expensetracker.controller;

import com.expensetracker.dto.TransactionRequest;
import com.expensetracker.dto.TransactionResponse;
import com.expensetracker.model.User;
import com.expensetracker.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Protected REST endpoints for transaction CRUD and wallet summary.
 * Called by: frontend/src/services/api.js (transactionAPI) via /api/transactions/**
 * Auth: Requires valid JWT (populated by security/JwtFilter.java into @AuthenticationPrincipal User).
 * Calls: service/TransactionService.java
 */
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    /**
     * GET /api/transactions?category=Food&startDate=2026-01-01&endDate=2026-12-31
     */
    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getTransactions(
            @AuthenticationPrincipal User user,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate) {

        List<TransactionResponse> transactions =
                transactionService.getTransactions(user.getId(), category, startDate, endDate);
        return ResponseEntity.ok(transactions);
    }

    /**
     * POST /api/transactions
     */
    @PostMapping
    public ResponseEntity<TransactionResponse> createTransaction(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody TransactionRequest request) {

        TransactionResponse response = transactionService.createTransaction(user, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * PUT /api/transactions/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<TransactionResponse> updateTransaction(
            @AuthenticationPrincipal User user,
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request) {

        TransactionResponse response = transactionService.updateTransaction(user.getId(), id, request);
        return ResponseEntity.ok(response);
    }

    /**
     * DELETE /api/transactions/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTransaction(
            @AuthenticationPrincipal User user,
            @PathVariable Long id) {

        transactionService.deleteTransaction(user.getId(), id);
        return ResponseEntity.ok(Map.of("message", "Transaction deleted successfully ✅"));
    }

    /**
     * GET /api/transactions/summary — dashboard totals
     */
    @GetMapping("/summary")
    public ResponseEntity<TransactionService.DashboardSummary> getSummary(
            @AuthenticationPrincipal User user) {

        TransactionService.DashboardSummary summary =
                transactionService.getDashboardSummary(user.getId());
        return ResponseEntity.ok(summary);
    }
}
