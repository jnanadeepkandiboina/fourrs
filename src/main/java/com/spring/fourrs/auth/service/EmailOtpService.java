package com.spring.fourrs.auth.service;

import com.spring.fourrs.auth.entity.EmailOtp;
import com.spring.fourrs.auth.repository.EmailOtpRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;

@Service
@AllArgsConstructor
@Transactional
public class EmailOtpService {

    private static final int OTP_LENGTH = 6;
    private static final int OTP_EXPIRY_MINUTES = 5;
    private static final int RATE_LIMIT_SECONDS = 60;

    private final EmailOtpRepository emailOtpRepository;
    private final SecureRandom secureRandom = new SecureRandom();

    /**
     * Generates a new OTP for the given email.
     * Invalidates any existing OTP for that email.
     * Rate limits requests to one per minute.
     */
    public String generateOtp(String email) {
        // 1. Check Rate Limit
        emailOtpRepository.findTopByEmailOrderByCreatedAtDesc(email).ifPresent(lastOtp -> {
            if (lastOtp.getCreatedAt().plusSeconds(RATE_LIMIT_SECONDS).isAfter(LocalDateTime.now())) {
                throw new RuntimeException("Please wait before requesting a new OTP.");
            }
        });

        // 2. Invalidate previous OTPs
        emailOtpRepository.deleteByEmail(email);

        // 3. Generate secure OTP
        String otp = generateNumericOtp();

        // 4. Create OTP entity
        EmailOtp emailOtp = new EmailOtp();
        emailOtp.setEmail(email);
        emailOtp.setOtp(otp);
        emailOtp.setExpiresAt(LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES));

        // 5. Save OTP
        emailOtpRepository.save(emailOtp);

        // TEMP (DEV ONLY): log OTP
        System.out.println("[DEV] Email OTP for " + email + " = " + otp);

        return otp;
    }

    /**
     * Verifies the OTP for the given email.
     * OTP is single-use and deleted after successful verification.
     */
    public boolean verifyOtp(String email, String otp) {
        return emailOtpRepository.findByEmailAndOtp(email, otp)
                .filter(storedOtp -> !isExpired(storedOtp))
                .map(validOtp -> {
                    // OTP is valid → delete it (single-use)
                    emailOtpRepository.deleteByEmail(email);
                    return true;
                })
                .orElse(false);
    }

    /**
     * Checks if OTP is expired.
     */
    private boolean isExpired(EmailOtp otp) {
        return otp.getExpiresAt().isBefore(LocalDateTime.now());
    }

    /**
     * Generates a secure 6-digit numeric OTP.
     */
    private String generateNumericOtp() {
        int bound = (int) Math.pow(10, OTP_LENGTH);
        int otpNumber = secureRandom.nextInt(bound);
        return String.format("%06d", otpNumber);
    }
}
