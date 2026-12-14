package com.expensetracker.dto;

/** Response DTO returned by controller/ReportController.java (/api/reports/monthly) for the Bar chart in frontend/src/components/ReportChart.jsx. */
public class MonthlySummary {
    private int year;
    private int month;
    private String monthName;
    private Double income;
    private Double expense;
    private Double balance;

    public MonthlySummary() {}
    public MonthlySummary(int year, int month, String monthName, Double income, Double expense, Double balance) {
        this.year = year; this.month = month; this.monthName = monthName;
        this.income = income; this.expense = expense; this.balance = balance;
    }

    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }
    public int getMonth() { return month; }
    public void setMonth(int month) { this.month = month; }
    public String getMonthName() { return monthName; }
    public void setMonthName(String monthName) { this.monthName = monthName; }
    public Double getIncome() { return income; }
    public void setIncome(Double income) { this.income = income; }
    public Double getExpense() { return expense; }
    public void setExpense(Double expense) { this.expense = expense; }
    public Double getBalance() { return balance; }
    public void setBalance(Double balance) { this.balance = balance; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private int year;
        private int month;
        private String monthName;
        private Double income;
        private Double expense;
        private Double balance;

        public Builder year(int year) { this.year = year; return this; }
        public Builder month(int month) { this.month = month; return this; }
        public Builder monthName(String monthName) { this.monthName = monthName; return this; }
        public Builder income(Double income) { this.income = income; return this; }
        public Builder expense(Double expense) { this.expense = expense; return this; }
        public Builder balance(Double balance) { this.balance = balance; return this; }

        public MonthlySummary build() {
            return new MonthlySummary(year, month, monthName, income, expense, balance);
        }
    }
}
