package com.spring.fourrs.analytics.dto;

import java.time.LocalDateTime;

public record DonorTableDto(
        String username,
        String email,
        long donationCount,
        LocalDateTime lastDonationAt
) {}
