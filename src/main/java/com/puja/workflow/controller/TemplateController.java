package com.puja.workflow.controller;

import com.puja.workflow.dto.UpdateTemplateRequest;
import com.puja.workflow.entity.NotificationTemplate;
import com.puja.workflow.service.TemplateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/templates")
@RequiredArgsConstructor
public class TemplateController {

    private final TemplateService templateService;

    @GetMapping
    public List<NotificationTemplate> getAll() {
        return templateService.getAll();
    }

    @PutMapping("/{id}")
    public NotificationTemplate update(@PathVariable Long id,
                                       @Valid @RequestBody UpdateTemplateRequest request) {
        return templateService.update(id, request.messageTemplate());
    }
}