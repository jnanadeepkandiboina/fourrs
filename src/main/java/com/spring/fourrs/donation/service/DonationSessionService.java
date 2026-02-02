package com.spring.fourrs.donation.service;

import com.spring.fourrs.donation.dto.SessionRequest;
import com.spring.fourrs.donation.entity.DonationSession;
import com.spring.fourrs.donation.repository.DonationSessionRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class DonationSessionService {

    private final DonationSessionRepository sessionRepository;

    @Transactional
    public DonationSession createSession(SessionRequest request) {
        DonationSession session = new DonationSession();
        session.setName(request.name());
        session.setEmail(request.email());
        session.setCauses(request.causes());
        return sessionRepository.save(session);
    }

    public boolean isSessionValid(UUID sessionId) {
        return sessionRepository.findById(sessionId)
                .map(session -> session.getExpiresAt().isAfter(LocalDateTime.now()))
                .orElse(false);
    }
}
