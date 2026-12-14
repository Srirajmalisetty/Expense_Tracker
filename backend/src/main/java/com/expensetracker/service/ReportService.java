package com.expensetracker.service;

import com.expensetracker.dto.CategorySummary;
import com.expensetracker.dto.MonthlySummary;
import com.expensetracker.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.time.Month;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Chart & report aggregation logic.
 * Called by: controller/ReportController.java
 * Calls: repository/TransactionRepository.java
 */
@Service
public class ReportService {

    private final TransactionRepository transactionRepository;

    public ReportService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    /**
     * Category-wise breakdown for either "Income" or "Expense".
     */
    public List<CategorySummary> getCategoryReport(Long userId, String type) {
        String targetType = (type != null && type.equalsIgnoreCase("Income")) ? "Income" : "Expense";

        List<Object[]> rows = transactionRepository.sumByCategoryAndType(userId, targetType);

        double total = rows.stream()
                .mapToDouble(r -> ((Number) r[1]).doubleValue())
                .sum();

        return rows.stream().map(r -> {
            String category = (String) r[0];
            double amount = ((Number) r[1]).doubleValue();
            double percentage = total > 0 ? Math.round(amount / total * 10000.0) / 100.0 : 0;

            return CategorySummary.builder()
                    .category(category)
                    .amount(amount)
                    .percentage(percentage)
                    .build();
        }).collect(Collectors.toList());
    }

    /**
     * Monthly income vs expense trends.
     */
    public List<MonthlySummary> getMonthlyReport(Long userId) {
        List<Object[]> rows = transactionRepository.monthlyTrends(userId);

        // Group by year-month key
        Map<String, MonthlySummary> map = new LinkedHashMap<>();

        for (Object[] row : rows) {
            int year = ((Number) row[0]).intValue();
            int month = ((Number) row[1]).intValue();
            String type = (String) row[2];
            double amount = ((Number) row[3]).doubleValue();

            String key = year + "-" + month;
            MonthlySummary summary = map.computeIfAbsent(key, k -> {
                String monthName = Month.of(month).getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                return MonthlySummary.builder()
                        .year(year)
                        .month(month)
                        .monthName(monthName + " " + year)
                        .income(0.0)
                        .expense(0.0)
                        .balance(0.0)
                        .build();
            });

            if ("Income".equals(type)) {
                summary.setIncome(summary.getIncome() + amount);
            } else {
                summary.setExpense(summary.getExpense() + amount);
            }
            summary.setBalance(summary.getIncome() - summary.getExpense());
        }

        return new ArrayList<>(map.values());
    }
}
