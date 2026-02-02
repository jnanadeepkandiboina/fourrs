package com.spring.fourrs.donation.controller;

import com.spring.fourrs.common.response.ApiResponse;
import com.spring.fourrs.donation.dto.SessionRequest;
import com.spring.fourrs.donation.entity.DonationSession;
import com.spring.fourrs.donation.service.DonationSessionService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/session")
@AllArgsConstructor
public class DonationSessionController {

    private final DonationSessionService sessionService;

    @PostMapping("/create")
    public ResponseEntity<ApiResponse<Map<String, String>>> createSession(@RequestBody SessionRequest request) {
        DonationSession session = sessionService.createSession(request);
        return ResponseEntity.ok(ApiResponse.success(
            "Session created",
            Map.of("sessionId", session.getId().toString())
        ));
    }

    @GetMapping("/validate/{sessionId}")
    public ResponseEntity<ApiResponse<Boolean>> validateSession(@PathVariable UUID sessionId) {
        boolean isValid = sessionService.isSessionValid(sessionId);
        return ResponseEntity.ok(ApiResponse.success("Session status", isValid));
    }
}
