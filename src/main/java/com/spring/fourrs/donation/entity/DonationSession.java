package com.spring.fourrs.donation.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "donation_sessions")
@Getter
@Setter
public class DonationSession {

    @Id
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "session_causes", joinColumns = @JoinColumn(name = "session_id"))
    @Column(name = "cause")
    private List<String> causes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus paymentStatus;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    public DonationSession() {
        this.id = UUID.randomUUID();
        this.createdAt = LocalDateTime.now();
        this.expiresAt = this.createdAt.plusHours(12);
        this.paymentStatus = PaymentStatus.PENDING;
    }
}
