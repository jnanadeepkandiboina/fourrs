package com.spring.fourrs.donation.dto;

import java.util.List;

public record SessionRequest(String name, String email, List<String> causes) {}
