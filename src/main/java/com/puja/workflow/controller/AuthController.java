package com.puja.workflow.controller;

import com.puja.workflow.dto.LoginRequest;
import com.puja.workflow.dto.LoginResponse;
import com.puja.workflow.repository.AdminRepository;
import com.puja.workflow.security.JwtService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return adminRepository.findByUsername(request.username())
                .filter(admin -> passwordEncoder.matches(request.password(), admin.getPasswordHash()))
                .map(admin -> new LoginResponse(jwtService.generateToken(admin.getUsername()), admin.getUsername()))
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password"));
    }
}