package com.spring.fourrs.donation.controller;

import com.spring.fourrs.common.response.ApiResponse;
import com.spring.fourrs.donation.entity.DonationSession;
import com.spring.fourrs.donation.entity.PaymentStatus;
import com.spring.fourrs.donation.repository.DonationSessionRepository;
import com.spring.fourrs.donation.service.DonationService;
import com.spring.fourrs.donation.service.DonationSessionService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/payment")
@AllArgsConstructor
public class PaymentController {

    private final DonationService donationService;
    private final DonationSessionService sessionService;
    private final DonationSessionRepository sessionRepository;

    @PostMapping("/success")
    public ResponseEntity<ApiResponse<Void>> paymentSuccess(@RequestBody Map<String, String> payload) {
        UUID sessionId = UUID.fromString(payload.get("sessionId"));

        if (!sessionService.isSessionValid(sessionId)) {
            throw new RuntimeException("Invalid or expired session.");
        }

        DonationSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found."));

        session.setPaymentStatus(PaymentStatus.SUCCESS);
        sessionRepository.save(session);

        donationService.createDonation(sessionId);

        return ResponseEntity.ok(ApiResponse.success("Payment successful and donation recorded."));
    }
}
