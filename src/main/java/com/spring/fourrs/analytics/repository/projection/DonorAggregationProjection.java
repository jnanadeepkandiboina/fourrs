package com.spring.fourrs.analytics.repository.projection;

import java.time.LocalDateTime;

public interface DonorAggregationProjection {

    String getName(); // Changed from getUsername()

    String getEmail();

    Long getDonationCount();

    LocalDateTime getLastDonationAt();
}
