package com.spring.fourrs.donation.repository;

import com.spring.fourrs.donation.entity.DonationSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface DonationSessionRepository extends JpaRepository<DonationSession, UUID> {}
