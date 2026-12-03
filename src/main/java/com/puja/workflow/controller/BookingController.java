package com.puja.workflow.controller;

import com.puja.workflow.dto.CreateBookingRequest;
import com.puja.workflow.dto.NotificationLogResponse;
import com.puja.workflow.entity.Booking;
import com.puja.workflow.service.BookingService;
import com.puja.workflow.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final NotificationService notificationService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Booking create(@Valid @RequestBody CreateBookingRequest request) {
        return bookingService.create(request);
    }

    @GetMapping
    public List<Booking> getAll() {
        return bookingService.getAll();
    }

    @GetMapping("/{id}")
    public Booking getOne(@PathVariable Long id) {
        return bookingService.getById(id);
    }

    @PostMapping("/{id}/advance")
    public Booking advance(@PathVariable Long id) {
        return bookingService.advanceStatus(id);
    }

    @GetMapping("/{id}/notifications")
    public List<NotificationLogResponse> notifications(@PathVariable Long id) {
        return notificationService.getByBooking(id);
    }
}