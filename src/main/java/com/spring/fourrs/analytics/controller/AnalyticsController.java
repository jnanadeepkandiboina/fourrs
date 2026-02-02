package com.spring.fourrs.analytics.controller;

import com.spring.fourrs.analytics.dto.DonorTableDto;
import com.spring.fourrs.analytics.dto.SummaryStatsDto;
import com.spring.fourrs.analytics.dto.TimelinePointDto;
import com.spring.fourrs.analytics.enums.AnalyticsRange;
import com.spring.fourrs.analytics.service.AnalyticsService;
import com.spring.fourrs.common.response.ApiResponse;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    /**
     * Summary cards: today, week, month, year, total
     */
    @GetMapping("/summary")
    public ApiResponse<SummaryStatsDto> getSummary() {
        return ApiResponse.success(
                "Summary analytics",
                analyticsService.getSummaryStats()
        );
    }

    /**
     * Donor table - Top 10 donors of all time
     */
    @GetMapping("/donors")
    public ApiResponse<List<DonorTableDto>> getDonorTable() {
        return ApiResponse.success(
                "Donor table",
                analyticsService.getDonorTable()
        );
    }

    /**
     * Paginated donor list
     */
    @GetMapping("/donors-list")
    public ApiResponse<Page<DonorTableDto>> getDonorList(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "30") int size,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime from,
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime to,
            @RequestParam(defaultValue = "date") String groupBy,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "date_desc") String sort
    ) {
        return ApiResponse.success(
                "Donor list",
                analyticsService.getDonorList(page, size, from, to, groupBy, search, sort)
        );
    }

    @GetMapping("/timeline")
    public ApiResponse<List<TimelinePointDto>> getTimeline(
            @RequestParam AnalyticsRange range
    ) {
        return ApiResponse.success(
                "Timeline analytics",
                analyticsService.getTimeline(range)
        );
    }


}
