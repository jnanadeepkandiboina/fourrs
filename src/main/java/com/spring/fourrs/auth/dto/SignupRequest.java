package com.spring.fourrs.auth.dto;

public record SignupRequest(
        String username,
        String email,
        String password
) {}
