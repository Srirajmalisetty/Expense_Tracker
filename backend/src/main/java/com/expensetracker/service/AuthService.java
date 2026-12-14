package com.expensetracker.service;

import com.expensetracker.dto.AuthResponse;
import com.expensetracker.dto.LoginRequest;
import com.expensetracker.dto.RegisterRequest;
import com.expensetracker.model.Transaction;
import com.expensetracker.model.User;
import com.expensetracker.repository.TransactionRepository;
import com.expensetracker.repository.UserRepository;
import com.expensetracker.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

/**
 * Authentication business logic.
 * Called by: controller/AuthController.java
 * Calls: repository/UserRepository.java, repository/TransactionRepository.java, security/JwtUtil.java
 */
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository,
                       TransactionRepository transactionRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    /**
     * Register a new user account, hash password with BCrypt, and return a JWT.
     */
    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "An account with this email already exists");
        }

        User user = User.builder()
                .name(request.getName().trim())
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        user = userRepository.save(user);

        String token = jwtUtil.generateToken(user.getId(), user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .message("Registration successful! Welcome aboard 🎉")
                .build();
    }

    /**
     * Authenticate an existing user and issue a JWT token.
     */
    public AuthResponse login(LoginRequest request) {
        String email = normalizeEmail(request.getEmail());

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .message("Welcome back, " + user.getName() + "! 👋")
                .build();
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }

    /**
     * Guest login — creates or retrieves the demo guest account and seeds sample data.
     */
    public AuthResponse guestLogin() {
        String guestEmail = "guest@expensetracker.demo";

        User guest = userRepository.findByEmail(guestEmail).orElseGet(() -> {
            User newGuest = User.builder()
                    .name("Guest User")
                    .email(guestEmail)
                    .password(passwordEncoder.encode("guest123"))
                    .build();
            newGuest = userRepository.save(newGuest);
            seedGuestData(newGuest);
            return newGuest;
        });

        String token = jwtUtil.generateToken(guest.getId(), guest.getEmail());

        return AuthResponse.builder()
                .token(token)
                .userId(guest.getId())
                .name(guest.getName())
                .email(guest.getEmail())
                .message("Welcome, Guest! Explore the app with sample data 🚀")
                .build();
    }

    /**
     * Seeds the guest account with the required demo transactions.
     */
    private void seedGuestData(User guest) {
        LocalDate today = LocalDate.now();

        transactionRepository.save(Transaction.builder()
                .user(guest).type("Income").amount(40000.0)
                .category("Salary").date(today.withDayOfMonth(1))
                .description("Monthly salary").build());

        transactionRepository.save(Transaction.builder()
                .user(guest).type("Expense").amount(5000.0)
                .category("Food").date(today.withDayOfMonth(5))
                .description("Groceries and dining out").build());

        transactionRepository.save(Transaction.builder()
                .user(guest).type("Expense").amount(2000.0)
                .category("Travel").date(today.withDayOfMonth(10))
                .description("Cab rides and metro").build());

        transactionRepository.save(Transaction.builder()
                .user(guest).type("Expense").amount(3000.0)
                .category("Shopping").date(today.withDayOfMonth(15))
                .description("Online shopping haul").build());
    }
}
