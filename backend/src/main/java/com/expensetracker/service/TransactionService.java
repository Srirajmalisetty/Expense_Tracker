package com.expensetracker.service;

import com.expensetracker.dto.TransactionRequest;
import com.expensetracker.dto.TransactionResponse;
import com.expensetracker.model.Transaction;
import com.expensetracker.model.User;
import com.expensetracker.repository.TransactionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Transaction CRUD and dashboard summary business logic.
 * Called by: controller/TransactionController.java
 * Calls: repository/TransactionRepository.java (persists to H2 table `transactions`)
 */
@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    /**
     * Get all transactions for a user, with optional category and date range filters.
     * Supports single-sided date filters (startDate only or endDate only).
     */
    public List<TransactionResponse> getTransactions(Long userId, String category,
                                                     String startDate, String endDate) {
        List<Transaction> transactions;

        boolean hasCategory = category != null && !category.isBlank();
        boolean hasStart = startDate != null && !startDate.isBlank();
        boolean hasEnd = endDate != null && !endDate.isBlank();

        LocalDate start = hasStart ? parseDate(startDate) : LocalDate.of(1900, 1, 1);
        LocalDate end = hasEnd ? parseDate(endDate) : LocalDate.of(9999, 12, 31);

        if (hasCategory && (hasStart || hasEnd)) {
            transactions = transactionRepository.findByUserIdAndCategoryAndDateBetweenOrderByDateDesc(
                    userId, category, start, end);
        } else if (hasCategory) {
            transactions = transactionRepository.findByUserIdAndCategoryOrderByDateDesc(userId, category);
        } else if (hasStart || hasEnd) {
            transactions = transactionRepository.findByUserIdAndDateBetweenOrderByDateDesc(
                    userId, start, end);
        } else {
            transactions = transactionRepository.findByUserIdOrderByDateDesc(userId);
        }

        return transactions.stream().map(this::toResponse).collect(Collectors.toList());
    }

    /**
     * Create a new transaction.
     */
    public TransactionResponse createTransaction(User user, TransactionRequest request) {
        Transaction transaction = Transaction.builder()
                .user(user)
                .type(request.getType())
                .amount(request.getAmount())
                .category(request.getCategory())
                .date(parseDate(request.getDate()))
                .description(request.getDescription() != null ? request.getDescription() : "")
                .build();

        transaction = transactionRepository.save(transaction);
        return toResponse(transaction);
    }

    /**
     * Update an existing transaction (only if owned by the user).
     */
    public TransactionResponse updateTransaction(Long userId, Long transactionId,
                                                  TransactionRequest request) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transaction not found"));

        if (!transaction.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "You can only edit your own transactions");
        }

        transaction.setType(request.getType());
        transaction.setAmount(request.getAmount());
        transaction.setCategory(request.getCategory());
        transaction.setDate(parseDate(request.getDate()));
        transaction.setDescription(request.getDescription() != null ? request.getDescription() : "");

        transaction = transactionRepository.save(transaction);
        return toResponse(transaction);
    }

    private LocalDate parseDate(String value) {
        try {
            return LocalDate.parse(value);
        } catch (DateTimeParseException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Invalid date format. Expected YYYY-MM-DD");
        }
    }

    /**
     * Delete a transaction (only if owned by the user).
     */
    public void deleteTransaction(Long userId, Long transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transaction not found"));

        if (!transaction.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "You can only delete your own transactions");
        }

        transactionRepository.delete(transaction);
    }

    /**
     * Get dashboard summary (total income, total expense, balance).
     */
    public DashboardSummary getDashboardSummary(Long userId) {
        Double totalIncome = transactionRepository.sumAmountByUserIdAndType(userId, "Income");
        Double totalExpense = transactionRepository.sumAmountByUserIdAndType(userId, "Expense");
        Double balance = totalIncome - totalExpense;
        return new DashboardSummary(totalIncome, totalExpense, balance);
    }

    private TransactionResponse toResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .type(t.getType())
                .amount(t.getAmount())
                .category(t.getCategory())
                .date(t.getDate().toString())
                .description(t.getDescription())
                .createdAt(t.getCreatedAt() != null ? t.getCreatedAt().toString() : "")
                .build();
    }

    /**
     * Simple record for dashboard data.
     */
    public record DashboardSummary(Double totalIncome, Double totalExpense, Double balance) {}
}
