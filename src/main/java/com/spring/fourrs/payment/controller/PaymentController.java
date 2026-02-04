package com.spring.fourrs.payment.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.spring.fourrs.common.response.ApiResponse;
import com.spring.fourrs.donation.entity.DonationSession;
import com.spring.fourrs.donation.entity.PaymentStatus;
import com.spring.fourrs.donation.repository.DonationSessionRepository;
import com.spring.fourrs.donation.service.DonationService;
import com.spring.fourrs.donation.service.DonationSessionService;
import com.spring.fourrs.payment.dto.CreateOrderRequest;
import com.spring.fourrs.payment.dto.PaymentVerifyRequest;
import com.spring.fourrs.payment.service.PaymentService;
import lombok.AllArgsConstructor;
import org.json.JSONObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/payment")
@AllArgsConstructor
public class PaymentController {

    private final RazorpayClient razorpayClient;
    private final DonationService donationService;
    private final DonationSessionService sessionService;
    private final DonationSessionRepository sessionRepository;
    private final PaymentService paymentService;

    @PostMapping("/create-order")
    public ApiResponse<?> createOrder(@RequestBody CreateOrderRequest request)
            throws RazorpayException {

        // 1️⃣ Convert ₹ → paise
        int amountInPaise = request.amount() * 100;

        // 2️⃣ Prepare Razorpay order payload
        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amountInPaise);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", request.sessionId().toString());
        orderRequest.put("payment_capture", 1); // auto capture

        // 3️⃣ Create order
        Order order = razorpayClient.orders.create(orderRequest);

        // 4️⃣ Return only safe fields
        return ApiResponse.success(
                "Order created",
                Map.of(
                        "orderId", order.get("id"),
                        "amount", order.get("amount"),
                        "currency", order.get("currency")
                )
        );
    }

    @PostMapping("/verify")
    public ApiResponse<?> verifyPayment(
            @RequestBody PaymentVerifyRequest request
    ) {
        paymentService.verifyAndProcessPayment(request);
        return ApiResponse.success("Payment verified successfully", null);
    }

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

