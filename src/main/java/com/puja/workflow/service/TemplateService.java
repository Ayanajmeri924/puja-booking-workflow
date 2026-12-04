package com.puja.workflow.service;

import com.puja.workflow.entity.NotificationTemplate;
import com.puja.workflow.repository.NotificationTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class TemplateService {

    private static final Set<String> ALLOWED = Set.of("devotee_name", "puja_name", "booking_id");
    private static final Pattern PLACEHOLDER = Pattern.compile("\\{\\{([^{}]*)\\}\\}");

    private final NotificationTemplateRepository templateRepository;

    @Transactional(readOnly = true)
    public List<NotificationTemplate> getAll() {
        return templateRepository.findAll().stream()
                .sorted(Comparator.comparing(NotificationTemplate::getStatus))   // workflow order
                .toList();
    }

    @Transactional
    public NotificationTemplate update(Long id, String text) {
        NotificationTemplate template = templateRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Template not found: " + id));

        Matcher matcher = PLACEHOLDER.matcher(text);
        while (matcher.find()) {
            if (!ALLOWED.contains(matcher.group(1))) {
                throw new IllegalArgumentException(
                        "Unknown placeholder {{" + matcher.group(1) + "}}. Allowed: {{devotee_name}}, {{puja_name}}, {{booking_id}}");
            }
        }

        template.setMessageTemplate(text.trim());
        return templateRepository.save(template);
    }
}