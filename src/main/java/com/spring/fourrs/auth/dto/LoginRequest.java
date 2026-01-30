package com.spring.fourrs.auth.dto;

public record LoginRequest(
        String email,
        String password
) {}
