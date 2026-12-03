package com.puja.workflow.service;

import com.puja.workflow.dto.CreateBookingRequest;
import com.puja.workflow.entity.Booking;
import com.puja.workflow.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Year;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;

    @Transactional
    public Booking create(CreateBookingRequest request) {
        Booking booking = new Booking();
        booking.setDevoteeName(request.devoteeName().trim());
        booking.setPhone(request.phone());
        booking.setPujaName(request.pujaName().trim());
        booking = bookingRepository.save(booking);

        booking.setBookingCode(String.format("BK-%d-%04d", Year.now().getValue(), booking.getId()));
        booking = bookingRepository.save(booking);

        notificationService.notifyStatusChange(booking);   // "Booking Confirmed" message
        return booking;
    }

    @Transactional
    public Booking advanceStatus(Long id) {
        Booking booking = getById(id);
        booking.setStatus(booking.getStatus().next());     // throws if already at the last step
        booking = bookingRepository.save(booking);

        notificationService.notifyStatusChange(booking);
        return booking;
    }

    @Transactional(readOnly = true)
    public List<Booking> getAll() {
        return bookingRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Booking getById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Booking not found: " + id));
    }
}