package com.spring.fourrs.donation.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "donations")
@Setter @Getter
public class Donation {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false)
    private UUID sessionId; // Changed from userId

    @Column(nullable = false)
    private LocalDateTime createdAt;

    protected Donation() {
        // JPA only
    }

    public Donation(UUID sessionId) { // Changed from userId
        this.sessionId = sessionId;
        this.createdAt = LocalDateTime.now();
    }

}
