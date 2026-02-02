package com.spring.fourrs.donation.repository;

import com.spring.fourrs.donation.entity.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface DonationRepository extends JpaRepository<Donation, UUID> {

    /**
     * Find donations in a time range.
     * Used for analytics filtering.
     */
    List<Donation> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    /**
     * Fetch donations in a time range (for grouping in analytics).
     */
    @Query("""
        SELECT d
        FROM Donation d
        WHERE d.createdAt BETWEEN :start AND :end
        ORDER BY d.createdAt ASC
    """)
    List<Donation> findDonationsForAnalytics(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
}
