package com.puja.workflow.dto;

import com.puja.workflow.entity.NotificationLog;
import com.puja.workflow.enums.BookingStatus;

import java.time.LocalDateTime;

public record NotificationLogResponse(
        Long id,
        Long bookingId,
        String bookingCode,
        String devoteeName,
        BookingStatus status,
        String message,
        String channel,
        boolean success,
        String errorMessage,
        LocalDateTime sentAt
) {
    public static NotificationLogResponse from(NotificationLog log) {
        return new NotificationLogResponse(
                log.getId(),
                log.getBooking().getId(),
                log.getBooking().getBookingCode(),
                log.getBooking().getDevoteeName(),
                log.getStatus(),
                log.getMessage(),
                log.getChannel(),
                log.isSuccess(),
                log.getErrorMessage(),
                log.getSentAt()
        );
    }
}