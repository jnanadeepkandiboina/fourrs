package com.spring.fourrs.analytics.dto;


public record SummaryStatsDto(
        long today,
        long week,
        long month,
        long year,
        long total
) {}
