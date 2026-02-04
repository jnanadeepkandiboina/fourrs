package com.spring.fourrs.payment.service;

import com.spring.fourrs.common.service.EmailService;
import com.spring.fourrs.donation.entity.Donation;
import com.spring.fourrs.donation.entity.DonationSession;
import com.spring.fourrs.donation.entity.PaymentStatus;
import com.spring.fourrs.donation.repository.DonationRepository;
import com.spring.fourrs.donation.repository.DonationSessionRepository;
import com.spring.fourrs.payment.dto.PaymentVerifyRequest;
import com.spring.fourrs.payment.util.RazorpaySignatureUtil;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class PaymentService {

    @Value("${razorpay.key-secret}")
    private String razorpaySecret;

    private final DonationSessionRepository sessionRepository;
    private final DonationRepository donationRepository;
    private final EmailService emailService;

    public PaymentService(
            DonationSessionRepository sessionRepository,
            DonationRepository donationRepository,
            EmailService emailService
    ) {
        this.sessionRepository = sessionRepository;
        this.donationRepository = donationRepository;
        this.emailService = emailService;
    }

    @Transactional
    public void verifyAndProcessPayment(PaymentVerifyRequest req) {

        // 1️⃣ Verify signature
        String payload = req.orderId() + "|" + req.paymentId();
        String expectedSignature =
                RazorpaySignatureUtil.generateSignature(payload, razorpaySecret);

        if (!expectedSignature.equals(req.signature())) {
            throw new IllegalArgumentException("Invalid Razorpay signature");
        }

        // 2️⃣ Load donation session
        DonationSession session = sessionRepository.findById(req.sessionId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid session"));

        // 3️⃣ Idempotency check
        if (session.getPaymentStatus() == PaymentStatus.SUCCESS) {
            return; // already processed
        }

        // 4️⃣ Mark payment success
        session.setPaymentStatus(PaymentStatus.SUCCESS);
        sessionRepository.save(session);

        // 5️⃣ Create donation entry
        donationRepository.save(new Donation(session.getId()));

        // 6️⃣ Send receipt email (after successful DB save)
        EmailService.ReceiptData receiptData = new EmailService.ReceiptData(
                session.getEmail(),
                session.getName(),
                req.amount(), // Use amount from the request
                req.paymentId(),
                LocalDateTime.now()
        );
        emailService.sendReceiptEmail(receiptData);
    }
}
