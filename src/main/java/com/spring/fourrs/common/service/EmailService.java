package com.spring.fourrs.common.service;

import lombok.AllArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import jakarta.mail.internet.MimeMessage;
import org.springframework.mail.javamail.MimeMessageHelper;

import java.time.format.DateTimeFormatter;
import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    public record ReceiptData(
        String toEmail,
        String donorName,
        double amount,
        String transactionId,
        LocalDateTime donationDate
    ) {}

    public void sendReceiptEmail(ReceiptData data) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, "UTF-8");

            helper.setTo(data.toEmail());
            helper.setSubject("Thank you for your donation ❤️ – Receipt");

            String htmlBody = String.format("""
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <p>Dear <strong>%s</strong>,</p>

                <p>
                    Thank you for your generous donation ❤️  
                    This email serves as your official receipt.
                </p>

                <h3>Donation Details</h3>
                <table style="border-collapse: collapse;">
                    <tr>
                        <td><strong>Amount</strong></td>
                        <td style="padding-left:10px;">₹4</td>
                    </tr>
                    <tr>
                        <td><strong>Transaction ID</strong></td>
                        <td style="padding-left:10px;">%s</td>
                    </tr>
                    <tr>
                        <td><strong>Date</strong></td>
                        <td style="padding-left:10px;">%s</td>
                    </tr>
                </table>

                <p style="margin-top:20px;">
                    We truly appreciate your support.
                </p>

                <p>
                    — <strong>The Fourrs Team</strong>
                </p>
            </div>
            """,
                    data.donorName(),
                    data.transactionId(),
                    data.donationDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))
            );

            helper.setText(htmlBody, true); // true = HTML
            mailSender.send(mimeMessage);

            logger.info("Donation receipt sent successfully to {}", data.toEmail());
        } catch (Exception e) {
            logger.error("Failed to send donation receipt to {}: {}", data.toEmail(), e.getMessage());
        }
    }
}
