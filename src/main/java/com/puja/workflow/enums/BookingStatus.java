package com.puja.workflow.enums;

public enum BookingStatus {
    BOOKING_CONFIRMED, PUJA_STARTED, PUJA_COMPLETED, VIDEO_AVAILABLE;

    public BookingStatus next() {
        return switch (this) {
            case BOOKING_CONFIRMED -> PUJA_STARTED;
            case PUJA_STARTED -> PUJA_COMPLETED;
            case PUJA_COMPLETED -> VIDEO_AVAILABLE;
            case VIDEO_AVAILABLE -> throw new IllegalStateException("Workflow already complete");
        };
    }
}