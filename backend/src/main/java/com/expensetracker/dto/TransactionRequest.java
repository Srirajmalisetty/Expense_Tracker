package com.expensetracker.dto;

import jakarta.validation.constraints.*;

/** Request DTO received by controller/TransactionController.java (POST/PUT /api/transactions) from frontend/src/components/TransactionForm.jsx. */
public class TransactionRequest {

    @NotBlank(message = "Type is required (Income or Expense)")
    @Pattern(regexp = "^(Income|Expense)$", message = "Type must be 'Income' or 'Expense'")
    private String type;

    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be positive")
    private Double amount;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Date is required (YYYY-MM-DD)")
    private String date;

    private String description;

    public TransactionRequest() {}
    public TransactionRequest(String type, Double amount, String category, String date, String description) {
        this.type = type; this.amount = amount; this.category = category;
        this.date = date; this.description = description;
    }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
