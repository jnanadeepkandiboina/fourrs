package com.spring.fourrs.analytics.repository.projection;

import java.time.LocalDateTime;
import java.util.UUID;

public interface DonorAggregationProjection {
    UUID getId();
    String getName(); // Changed from getUsername()
    String getEmail();
    Long getDonationCount();
    LocalDateTime getLastDonationAt();
}
