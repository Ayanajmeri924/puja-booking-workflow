package com.puja.workflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CreateBookingRequest(
        @NotBlank(message = "Devotee name is required")
        String devoteeName,

        @NotBlank(message = "Phone is required")
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must be 10-15 digits including country code")
        String phone,

        @NotBlank(message = "Puja name is required")
        String pujaName
) {
}