package com.spring.fourrs.analytics.service;

import com.spring.fourrs.analytics.dto.DonorTableDto;
import com.spring.fourrs.analytics.dto.SummaryStatsDto;
import com.spring.fourrs.analytics.dto.TimelinePointDto;
import com.spring.fourrs.analytics.enums.AnalyticsRange;
import com.spring.fourrs.analytics.repository.AnalyticsRepository;
import com.spring.fourrs.analytics.repository.projection.DonorAggregationProjection;
import com.spring.fourrs.analytics.repository.projection.TimelineCountProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AnalyticsService {

    private final AnalyticsRepository analyticsRepository;

    public AnalyticsService(AnalyticsRepository analyticsRepository) {
        this.analyticsRepository = analyticsRepository;
    }

    public SummaryStatsDto getSummaryStats() {
        LocalDateTime now = LocalDateTime.now();
        
        // Aligning summary stats with chart ranges where possible
        // Today: Last 24 hours (matches "Last 24 Hours" label)
        long today = analyticsRepository.countDonationsBetween(now.minusDays(1), now);
        
        // Week: Last 7 days (matches "This Week" chart which shows 7 bars)
        long week = analyticsRepository.countDonationsBetween(now.minusDays(6).toLocalDate().atStartOfDay(), now);
        
        // Month: Last 30 days (matches "This Month" chart which shows 15 bars of 2 days each = 30 days)
        long month = analyticsRepository.countDonationsBetween(now.minusDays(30), now);
        
        // Year: Last 365 days (matches "This Year" chart which shows 12 bars of 1 month each)
        long year = analyticsRepository.countDonationsBetween(now.minusDays(365), now);
        
        long totalDonations = analyticsRepository.countDonationsBetween(now.minusYears(100),now);
        return new SummaryStatsDto(today, week, month, year, totalDonations);
    }

    public List<TimelinePointDto> getTimeline(AnalyticsRange range) {

        LocalDateTime[] window = resolveRange(range);
        LocalDateTime start = window[0];
        LocalDateTime end = window[1];

        List<TimelineCountProjection> raw;

        switch (range) {

            case TODAY:
                raw = analyticsRepository.getTimeline(start, end);
                break;

            case WEEK:
                raw = analyticsRepository.weeklyTimeline(start, end);
                break;

            case MONTH:
                raw = analyticsRepository.monthly15Timeline(start, end);
                break;

            case YEAR:
            default:
                raw = analyticsRepository.getTimeline(start, end);
                break;
        }

        return raw.stream()
                .map(p -> new TimelinePointDto(
                        p.getLabel(),
                        p.getCount()
                ))
                .toList();
    }



    public List<DonorTableDto> getDonorTable() {
        return analyticsRepository.getTopDonors()
                .stream()
                .map(this::mapToDonorDto)
                .toList();
    }

    public Page<DonorTableDto> getDonorList(int page, int size, LocalDateTime start, LocalDateTime end, String groupBy, String search, String sort) {
        LocalDateTime now = LocalDateTime.now();

        LocalDateTime effectiveStart =
                (start != null) ? start : now.minusDays(365);

        LocalDateTime effectiveEnd = now;

        Sort sortObj = parseSort(sort, groupBy);
        Pageable pageable = PageRequest.of(page, size, sortObj);
        
        String searchTerm = (search == null || search.trim().isEmpty()) ? null : search.trim();
        
        Page<DonorAggregationProjection> rawPage;
        if ("email".equalsIgnoreCase(groupBy)) {
            rawPage = analyticsRepository.findAllDonorsAggregated(effectiveStart, effectiveEnd, searchTerm, pageable);
        } else {
            rawPage = analyticsRepository.findAllDonors(effectiveStart, effectiveEnd, searchTerm, pageable);
        }
        
        return rawPage.map(this::mapToDonorDto);
    }

    private Sort parseSort(String sort, String groupBy) {
        if (sort == null) {
            return "email".equalsIgnoreCase(groupBy) 
                ? Sort.by(Sort.Direction.DESC, "donationCount") 
                : Sort.by(Sort.Direction.DESC, "lastDonationAt");
        }
        
        return switch (sort) {
            case "date_asc" -> Sort.by(Sort.Direction.ASC, "lastDonationAt");
            case "amount_desc" -> Sort.by(Sort.Direction.DESC, "donationCount");
            case "amount_asc" -> Sort.by(Sort.Direction.ASC, "donationCount");
            default -> "email".equalsIgnoreCase(groupBy) 
                ? Sort.by(Sort.Direction.DESC, "donationCount") 
                : Sort.by(Sort.Direction.DESC, "lastDonationAt");
        };
    }

    private DonorTableDto mapToDonorDto(DonorAggregationProjection p) {
        return new DonorTableDto(
                p.getName(),
                maskEmail(p.getEmail()),
                p.getDonationCount(),
                p.getLastDonationAt()
        );
    }

    private String maskEmail(String email) {
        if (email == null || !email.contains("@")) return "****";
        String[] parts = email.split("@");
        String name = parts[0];
        String domain = parts[1];
        if (name.length() <= 2) return "**@" + domain;
        return name.substring(0, 2) + "****@" + domain;
    }

    private LocalDateTime[] resolveRange(AnalyticsRange range) {
        LocalDateTime now = LocalDateTime.now();

        return switch (range) {
            case TODAY -> new LocalDateTime[]{
                    now.toLocalDate().atStartOfDay(),
                    now
            };
            case WEEK -> new LocalDateTime[]{
                    now.minusDays(6).toLocalDate().atStartOfDay(),
                    now
            };
            case MONTH -> new LocalDateTime[]{
                    now.minusDays(30),
                    now
            };
            case YEAR -> new LocalDateTime[]{
                    now.minusDays(365),
                    now
            };
        };
    }

}
