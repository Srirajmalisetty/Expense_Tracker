package com.expensetracker.dto;

/** Response DTO returned by controller/ReportController.java (/api/reports/category) for the Pie chart in frontend/src/components/ReportChart.jsx. */
public class CategorySummary {
    private String category;
    private Double amount;
    private Double percentage;

    public CategorySummary() {}
    public CategorySummary(String category, Double amount, Double percentage) {
        this.category = category; this.amount = amount; this.percentage = percentage;
    }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }
    public Double getPercentage() { return percentage; }
    public void setPercentage(Double percentage) { this.percentage = percentage; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String category;
        private Double amount;
        private Double percentage;

        public Builder category(String category) { this.category = category; return this; }
        public Builder amount(Double amount) { this.amount = amount; return this; }
        public Builder percentage(Double percentage) { this.percentage = percentage; return this; }

        public CategorySummary build() { return new CategorySummary(category, amount, percentage); }
    }
}
