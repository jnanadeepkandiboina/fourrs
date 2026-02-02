package com.spring.fourrs.analytics.repository;

import com.spring.fourrs.analytics.repository.projection.DonorAggregationProjection;
import com.spring.fourrs.analytics.repository.projection.TimelineCountProjection;
import com.spring.fourrs.donation.entity.Donation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface AnalyticsRepository extends Repository<Donation, UUID> {

    // --- Core Stats ---

    @Query(value = "SELECT COUNT(id) FROM donations", nativeQuery = true)
    long countTotalDonations();

    @Query(value = """
        SELECT COUNT(d.id)
        FROM donations d
        WHERE d.created_at >= CAST(:start AS TIMESTAMP) AND d.created_at < CAST(:end AS TIMESTAMP)
    """, nativeQuery = true)
    long countDonationsBetween(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

    // --- Timeline Chart ---

    /**
     * A single, robust query to generate a timeline with exactly 12 intervals.
     * This replaces all previous timeline queries (daily, weekly, monthly, 12-interval, 2-hour).
     * It works by generating 12 time buckets and LEFT JOINING donations to them, ensuring empty periods are counted as zero.
     */
    @Query(value = """
        WITH series AS (
            SELECT generate_series(0, 11) AS n
        ),
        params AS (
            SELECT
                CAST(:start AS TIMESTAMP) AS start_date,
                CAST(:end AS TIMESTAMP) AS end_date
        ),
        buckets AS (
            SELECT
                (p.start_date + (s.n * (p.end_date - p.start_date) / 12)) AS bucket_start,
                (p.start_date + ((s.n + 1) * (p.end_date - p.start_date) / 12)) AS bucket_end
            FROM series s, params p
        )
        SELECT
            CAST(b.bucket_start AS VARCHAR) AS label,
            COUNT(d.id) AS count
        FROM buckets b
        LEFT JOIN donations d ON d.created_at >= b.bucket_start AND d.created_at < b.bucket_end
        GROUP BY b.bucket_start
        ORDER BY b.bucket_start
    """, nativeQuery = true)
    List<TimelineCountProjection> getTimeline(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

    @Query(value = """
        SELECT
            CAST(date_trunc('hour', d.created_at) AS VARCHAR) AS label,
            COUNT(d.id) AS count
        FROM donations d
        WHERE d.created_at >= :start
          AND d.created_at < :end
        GROUP BY date_trunc('hour', d.created_at)
        ORDER BY date_trunc('hour', d.created_at)
    """, nativeQuery = true)
    List<TimelineCountProjection> hourlyTimeline(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

    @Query(value = """
    WITH series AS (
        SELECT generate_series(0, 14) AS n
    ),
    params AS (
        SELECT
            CAST(:start AS TIMESTAMP) AS start_date,
            CAST(:end AS TIMESTAMP) AS end_date
    ),
    buckets AS (
        SELECT
            p.start_date + (s.n * (p.end_date - p.start_date) / 15) AS bucket_start,
            p.start_date + ((s.n + 1) * (p.end_date - p.start_date) / 15) AS bucket_end
        FROM series s, params p
    )
    SELECT
        CAST(b.bucket_start AS VARCHAR) AS label,
        COUNT(d.id) AS count
    FROM buckets b
    LEFT JOIN donations d
        ON d.created_at >= b.bucket_start
       AND d.created_at < b.bucket_end
    GROUP BY b.bucket_start
    ORDER BY b.bucket_start
""", nativeQuery = true)
    List<TimelineCountProjection> monthly15Timeline(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );


    @Query(value = """
    WITH days AS (
        SELECT generate_series(CAST(:start AS DATE), CAST(:end AS DATE), '1 day') AS day
    )
    SELECT
        CAST(dy.day AS VARCHAR) AS label,
        COUNT(d.id) AS count
    FROM days dy
    LEFT JOIN donations d
        ON d.created_at >= dy.day
       AND d.created_at < dy.day + INTERVAL '1 day'
    GROUP BY dy.day
    ORDER BY dy.day
""", nativeQuery = true)
    List<TimelineCountProjection> weeklyTimeline(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );



    @Query(value = """
    SELECT
        CAST(date_trunc('month', d.created_at) AS VARCHAR) AS label,
        COUNT(d.id) AS count
    FROM donations d
    WHERE d.created_at >= :start
      AND d.created_at < :end
    GROUP BY date_trunc('month', d.created_at)
    ORDER BY date_trunc('month', d.created_at)
""", nativeQuery = true)
    List<TimelineCountProjection> monthlyTimeline(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

//    @Query(value = """
//        WITH params AS (
//            SELECT
//                CAST(:start AS TIMESTAMPTZ) AS start_date,
//                CAST(:end AS TIMESTAMPTZ) AS end_date
//        ),
//        intervals AS (
//            SELECT
//                p.start_date + (n * ((p.end_date - p.start_date) / 12)) AS bucket_start,
//                p.start_date + ((n + 1) * ((p.end_date - p.start_date) / 12)) AS bucket_end
//            FROM generate_series(0, 11) AS n, params p
//        )
//        SELECT
//            CAST(i.bucket_start AS VARCHAR) AS label,
//            (
//                SELECT COUNT(d.id)
//                FROM donations d
//                WHERE d.created_at >= i.bucket_start AND d.created_at < i.bucket_end
//            ) AS count
//        FROM intervals i
//        ORDER BY i.bucket_start
//    """, nativeQuery = true)
//    List<TimelineCountProjection> getTimelineWith12Intervals(
//            @Param("start") LocalDateTime start,
//            @Param("end") LocalDateTime end
//    );

    // --- Donor Tables ---

    /**
     * Shows top 10 donors of all time for the dashboard widget.
     */
    @Query(value = """
        SELECT
            ds.name AS name,
            ds.email AS email,
            COUNT(d.id) AS donationCount,
            MAX(d.created_at) AS lastDonationAt
        FROM donations d
        JOIN donation_sessions ds ON ds.id = d.session_id
        GROUP BY ds.name, ds.email
        ORDER BY donationCount DESC, lastDonationAt DESC
        LIMIT 10
    """, nativeQuery = true)
    List<DonorAggregationProjection> getTopDonors();

    /**
     * Paginated donation list (Transaction History).
     */
    @Query(value = """
        SELECT
            ds.name AS name,
            ds.email AS email,
            1 AS donationCount,
            d.created_at AS lastDonationAt
        FROM donations d
        JOIN donation_sessions ds ON ds.id = d.session_id
        WHERE d.created_at >= CAST(:start AS TIMESTAMP) AND d.created_at < CAST(:end AS TIMESTAMP)
        AND (:search IS NULL OR LOWER(ds.name) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')))
    """,
    countQuery = """
        SELECT COUNT(d.id)
        FROM donations d
        JOIN donation_sessions ds ON ds.id = d.session_id
        WHERE d.created_at >= CAST(:start AS TIMESTAMP) AND d.created_at < CAST(:end AS TIMESTAMP)
        AND (:search IS NULL OR LOWER(ds.name) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')))
    """,
    nativeQuery = true)
    Page<DonorAggregationProjection> findAllDonors(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end,
            @Param("search") String search,
            Pageable pageable
    );

    /**
     * Paginated donor list (Aggregated by Email).
     */
    @Query(value = """
        WITH RankedDonations AS (
            SELECT
                ds.name,
                ds.email,
                d.created_at,
                ROW_NUMBER() OVER(PARTITION BY ds.email ORDER BY d.created_at DESC) as rn
            FROM donations d
            JOIN donation_sessions ds ON ds.id = d.session_id
            WHERE d.created_at >= CAST(:start AS TIMESTAMP) AND d.created_at < CAST(:end AS TIMESTAMP)
            AND (:search IS NULL OR LOWER(ds.name) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')) OR LOWER(ds.email) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')))
        )
        SELECT
            (SELECT name FROM RankedDonations WHERE email = rd.email AND rn = 1) AS name,
            rd.email,
            COUNT(rd.email) AS donationCount,
            MAX(rd.created_at) AS lastDonationAt
        FROM RankedDonations rd
        GROUP BY rd.email
    """,
    countQuery = """
        SELECT COUNT(DISTINCT ds.email)
        FROM donations d
        JOIN donation_sessions ds ON ds.id = d.session_id
        WHERE d.created_at >= CAST(:start AS TIMESTAMP) AND d.created_at < CAST(:end AS TIMESTAMP)
        AND (:search IS NULL OR LOWER(ds.name) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')) OR LOWER(ds.email) LIKE LOWER(CONCAT('%', CAST(:search AS TEXT), '%')))
    """,
    nativeQuery = true)
    Page<DonorAggregationProjection> findAllDonorsAggregated(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end,
            @Param("search") String search,
            Pageable pageable
    );
}
