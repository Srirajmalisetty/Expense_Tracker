package com.expensetracker.dto;

/** Response DTO returned by controller/TransactionController.java to frontend/src/components/TransactionList.jsx. */
public class TransactionResponse {
    private Long id;
    private String type;
    private Double amount;
    private String category;
    private String date;
    private String description;
    private String createdAt;

    public TransactionResponse() {}

    public TransactionResponse(Long id, String type, Double amount, String category,
                                String date, String description, String createdAt) {
        this.id = id; this.type = type; this.amount = amount; this.category = category;
        this.date = date; this.description = description; this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String type;
        private Double amount;
        private String category;
        private String date;
        private String description;
        private String createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder type(String type) { this.type = type; return this; }
        public Builder amount(Double amount) { this.amount = amount; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder date(String date) { this.date = date; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder createdAt(String createdAt) { this.createdAt = createdAt; return this; }

        public TransactionResponse build() {
            return new TransactionResponse(id, type, amount, category, date, description, createdAt);
        }
    }
}
