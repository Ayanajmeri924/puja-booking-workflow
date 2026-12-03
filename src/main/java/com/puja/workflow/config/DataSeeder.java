package com.puja.workflow.config;

import com.puja.workflow.entity.NotificationTemplate;
import com.puja.workflow.enums.BookingStatus;
import com.puja.workflow.repository.NotificationTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final NotificationTemplateRepository repo;

    @Override
    public void run(String... args) {
        seed(BookingStatus.BOOKING_CONFIRMED,
                "🙏 Namaste {{devotee_name}}! Your booking {{booking_id}} for {{puja_name}} is confirmed.");
        seed(BookingStatus.PUJA_STARTED,
                "🪔 {{devotee_name}}, your {{puja_name}} has started. Booking: {{booking_id}}.");
        seed(BookingStatus.PUJA_COMPLETED,
                "✅ {{devotee_name}}, your {{puja_name}} is complete. Blessings! Booking: {{booking_id}}.");
        seed(BookingStatus.VIDEO_AVAILABLE,
                "🎥 {{devotee_name}}, the video of your {{puja_name}} is ready to watch. Booking: {{booking_id}}.");
    }

    private void seed(BookingStatus status, String text) {
        if (repo.findByStatus(status).isEmpty()) {
            NotificationTemplate template = new NotificationTemplate();
            template.setStatus(status);
            template.setMessageTemplate(text);
            repo.save(template);
        }
    }
}