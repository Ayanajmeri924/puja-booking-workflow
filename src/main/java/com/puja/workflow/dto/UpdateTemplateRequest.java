package com.puja.workflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateTemplateRequest(
        @NotBlank(message = "Template text cannot be empty")
        @Size(max = 1000, message = "Template is too long (max 1000 characters)")
        String messageTemplate
) {
}