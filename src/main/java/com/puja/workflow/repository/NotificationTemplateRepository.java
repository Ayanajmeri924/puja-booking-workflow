package com.puja.workflow.repository;

import com.puja.workflow.entity.NotificationTemplate;
import com.puja.workflow.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NotificationTemplateRepository extends JpaRepository<NotificationTemplate, Long> {
    Optional<NotificationTemplate> findByStatus(BookingStatus status);
}