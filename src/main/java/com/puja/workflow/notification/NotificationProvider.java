package com.puja.workflow.notification;

public interface NotificationProvider {

    String channel();

    SendResult send(String phone, String message);

    record SendResult(boolean success, String error) {
    }
}