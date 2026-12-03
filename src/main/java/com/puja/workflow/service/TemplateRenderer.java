package com.puja.workflow.service;

import com.puja.workflow.entity.Booking;
import org.springframework.stereotype.Component;

@Component
public class TemplateRenderer {

    public String render(String template, Booking booking) {
        return template
                .replace("{{devotee_name}}", booking.getDevoteeName())
                .replace("{{puja_name}}", booking.getPujaName())
                .replace("{{booking_id}}", booking.getBookingCode());
    }
}