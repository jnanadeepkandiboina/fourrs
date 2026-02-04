package com.spring.fourrs.payment.dto;

import java.util.UUID;

public record PaymentVerifyRequest(
        UUID sessionId,
        String orderId,
        String paymentId,
        String signature,
        double amount
) {}
