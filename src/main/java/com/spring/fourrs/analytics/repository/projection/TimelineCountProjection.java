package com.spring.fourrs.analytics.repository.projection;

public interface TimelineCountProjection {
    String getLabel();   // date as string
    Long getCount();     // distinct users
}
