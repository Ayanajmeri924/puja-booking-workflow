package com.puja.workflow.service;

import com.puja.workflow.dto.NotificationLogResponse;
import com.puja.workflow.entity.Booking;
import com.puja.workflow.entity.NotificationLog;
import com.puja.workflow.entity.NotificationTemplate;
import com.puja.workflow.notification.NotificationProvider;
import com.puja.workflow.repository.NotificationLogRepository;
import com.puja.workflow.repository.NotificationTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationTemplateRepository templateRepository;
    private final NotificationLogRepository logRepository;
    private final TemplateRenderer renderer;
    private final NotificationProvider provider;

    /** Builds the message for the booking's current status, sends it, and saves the result. */
    public NotificationLog notifyStatusChange(Booking booking) {
        NotificationTemplate template = templateRepository.findByStatus(booking.getStatus())
                .orElseThrow(() -> new IllegalStateException("No template for status " + booking.getStatus()));

        String message = renderer.render(template.getMessageTemplate(), booking);

        NotificationProvider.SendResult result;
        try {
            result = provider.send(booking.getPhone(), message);
        } catch (Exception e) {
            result = new NotificationProvider.SendResult(false, e.getMessage());
        }

        NotificationLog log = new NotificationLog();
        log.setBooking(booking);
        log.setStatus(booking.getStatus());
        log.setMessage(message);
        log.setChannel(provider.channel());
        log.setSuccess(result.success());
        log.setErrorMessage(result.error());
        return logRepository.save(log);
    }

    @Transactional(readOnly = true)
    public List<NotificationLogResponse> getAll() {
        return logRepository.findAllByOrderBySentAtDesc().stream()
                .map(NotificationLogResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<NotificationLogResponse> getByBooking(Long bookingId) {
        return logRepository.findByBookingIdOrderBySentAtDesc(bookingId).stream()
                .map(NotificationLogResponse::from)
                .toList();
    }
}