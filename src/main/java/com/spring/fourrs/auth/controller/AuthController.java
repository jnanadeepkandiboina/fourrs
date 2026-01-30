package com.spring.fourrs.auth.controller;

import com.spring.fourrs.auth.dto.LoginRequest;
import com.spring.fourrs.auth.dto.OtpVerifyRequest;
import com.spring.fourrs.auth.dto.SignupRequest;
import com.spring.fourrs.auth.entity.User;
import com.spring.fourrs.auth.repository.UserRepository;
import com.spring.fourrs.auth.service.AuthService;
import com.spring.fourrs.auth.service.EmailOtpService;
import com.spring.fourrs.common.config.JwtUtil;
import com.spring.fourrs.common.response.ApiResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@AllArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final EmailOtpService emailOtpService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<Void>> signup(@RequestBody SignupRequest req) {
        authService.signup(req.username(), req.email(), req.password());
        return ResponseEntity.ok(ApiResponse.success("OTP sent to email. Please verify."));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Void>> login(@RequestBody LoginRequest req) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        SecurityContextHolder.getContext().setAuthentication(authentication);

        authService.login(req.email(), req.password());
        return ResponseEntity.ok(ApiResponse.success("OTP sent to email. Please verify."));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<ApiResponse<Map<String, String>>> verifyOtp(@RequestBody OtpVerifyRequest req) {
        boolean valid = emailOtpService.verifyOtp(req.email(), req.otp());
        if (!valid) {
            throw new RuntimeException("Invalid or expired OTP.");
        }
        authService.verifyEmail(req.email());

        User user = userRepository.findByEmail(req.email())
                .orElseThrow(() -> new RuntimeException("User not found after OTP verification."));

        String token = jwtUtil.generateToken(user.getId(), user.getEmail());

        return ResponseEntity.ok(ApiResponse.success("Email verified successfully.", Map.of("token", token)));
    }
}
