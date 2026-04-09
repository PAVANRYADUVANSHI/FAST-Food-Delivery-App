package com.fastfood.app.service;

import com.fastfood.app.dto.AuthDto.*;
import com.fastfood.app.model.User;
import com.fastfood.app.repository.UserRepository;
import com.fastfood.app.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest req) {
        // If email already exists, just login
        if (userRepo.existsByEmail(req.getEmail())) {
            User existing = userRepo.findByEmail(req.getEmail()).get();
            String token = jwtUtil.generateToken(existing.getEmail(), existing.getRole().name());
            AuthResponse res = new AuthResponse();
            res.setToken(token);
            res.setName(existing.getName());
            res.setEmail(existing.getEmail());
            res.setRole(existing.getRole().name());
            res.setUserId(existing.getId());
            return res;
        }

        // Register instantly - no OTP, no verification
        User user = User.builder()
                .name(req.getName())
                .email(req.getEmail())
                .password(encoder.encode(req.getPassword() != null ? req.getPassword() : "password123"))
                .phone(req.getPhone())
                .verified(true) // auto verified
                .role(User.Role.USER)
                .build();
        userRepo.save(user);

        log.info("New user registered: {} ({})", user.getName(), user.getEmail());

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        AuthResponse res = new AuthResponse();
        res.setToken(token);
        res.setName(user.getName());
        res.setEmail(user.getEmail());
        res.setRole(user.getRole().name());
        res.setUserId(user.getId());
        return res;
    }

    // Keep for backward compat - not used anymore
    public String registerOtp(RegisterRequest req) {
        AuthResponse r = register(req);
        return "Account created! Welcome " + r.getName();
    }

    public String verifyOtp(OtpRequest req) {
        return "Verified successfully";
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("No account found with this email. Please register first."));
        if (!encoder.matches(req.getPassword(), user.getPassword()))
            throw new RuntimeException("Wrong password. Please try again.");

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        AuthResponse res = new AuthResponse();
        res.setToken(token);
        res.setName(user.getName());
        res.setEmail(user.getEmail());
        res.setRole(user.getRole().name());
        res.setUserId(user.getId());
        return res;
    }
}
