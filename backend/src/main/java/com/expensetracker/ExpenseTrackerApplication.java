package com.expensetracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Spring Boot entry point for the Expense Tracker backend.
 * Boots Tomcat on port 8082 (from src/main/resources/application.properties)
 * and scans com.expensetracker.* (controller, service, repository, security, model, exception).
 */
@SpringBootApplication
public class ExpenseTrackerApplication {

    public static void main(String[] args) {
        SpringApplication.run(ExpenseTrackerApplication.class, args);
    }
}
