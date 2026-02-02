package com.spring.fourrs.donation.service;

import com.spring.fourrs.donation.entity.Donation;
import com.spring.fourrs.donation.repository.DonationRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@AllArgsConstructor
public class DonationService {

    private final DonationRepository donationRepository;

    @Transactional
    public void createDonation(UUID sessionId) {
        Donation donation = new Donation(sessionId);
        donationRepository.save(donation);
    }
}
