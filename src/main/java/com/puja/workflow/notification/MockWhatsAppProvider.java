package com.puja.workflow.notification;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@ConditionalOnProperty(name = "notification.provider", havingValue = "mock", matchIfMissing = true)
public class MockWhatsAppProvider implements NotificationProvider {

    @Override
    public String channel() {
        return "MOCK_WHATSAPP";
    }

    @Override
    public SendResult send(String phone, String message) {
        log.info("[MOCK WhatsApp] to {} :: {}", phone, message);
        return new SendResult(true, null);
    }
}