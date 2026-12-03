package com.puja.workflow.repository;

import com.puja.workflow.entity.NotificationLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationLogRepository extends JpaRepository<NotificationLog, Long> {
    List<NotificationLog> findByBookingIdOrderBySentAtDesc(Long bookingId);
    List<NotificationLog> findAllByOrderBySentAtDesc();
}