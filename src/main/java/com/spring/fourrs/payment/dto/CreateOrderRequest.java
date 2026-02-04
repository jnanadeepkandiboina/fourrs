package com.spring.fourrs.payment.dto;

import java.util.UUID;

public record CreateOrderRequest(
        UUID sessionId,
        int amount   // amount in rupees (e.g. 4)
) {}

