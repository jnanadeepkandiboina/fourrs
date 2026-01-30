package com.spring.fourrs.auth.dto;

public record OtpVerifyRequest(
        String email,
        String otp
) {}

