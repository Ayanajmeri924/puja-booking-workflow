package com.puja.workflow.entity;

import com.puja.workflow.enums.BookingStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter @Setter @NoArgsConstructor
public class Booking {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String bookingCode;      // e.g. BK-2026-0001, shown in messages
    private String devoteeName;
    private String phone;            // with country code, e.g. 91XXXXXXXXXX
    private String pujaName;

    @Enumerated(EnumType.STRING)
    private BookingStatus status = BookingStatus.BOOKING_CONFIRMED;

    private LocalDateTime createdAt = LocalDateTime.now();
}