package com.carrental.service;

import com.carrental.entity.*;
import com.carrental.repository.RentalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class RentalService {
    
    @Autowired
    private RentalRepository rentalRepository;
    
    @Autowired
    private CarService carService;
    
    @Autowired
    private CustomerService customerService;
    
    public Rental createRental(Rental rental) {
        // Mark car as unavailable
        carService.updateCarAvailability(rental.getCar().getId(), false);
        return rentalRepository.save(rental);
    }
    
    public List<Rental> getAllRentals() {
        return rentalRepository.findAll();
    }
    
    public List<Rental> getActiveRentals() {
        return rentalRepository.findByStatus(Rental.RentalStatus.ACTIVE);
    }
    
    public List<Rental> getRentalsByCustomerId(Integer customerId) {
        return rentalRepository.findByCustomerCustomerId(customerId);
    }
    
    public List<Rental> getRentalsByCarId(Integer carId) {
        return rentalRepository.findByCarCarId(carId);
    }
    
    public Optional<Rental> getRentalById(Long id) {
        return rentalRepository.findById(id);
    }
    
    public Rental returnCar(Long rentalId) {
        Optional<Rental> rentalOpt = rentalRepository.findById(rentalId);
        if (rentalOpt.isPresent()) {
            Rental rental = rentalOpt.get();
            rental.setStatus(Rental.RentalStatus.RETURNED);
            rental.setReturnDate(LocalDateTime.now());
            
            // Mark car as available
            carService.updateCarAvailability(rental.getCar().getId(), true);
            
            return rentalRepository.save(rental);
        }
        return null;
    }
    
    public Rental cancelRental(Long rentalId) {
        Optional<Rental> rentalOpt = rentalRepository.findById(rentalId);
        if (rentalOpt.isPresent()) {
            Rental rental = rentalOpt.get();
            rental.setStatus(Rental.RentalStatus.CANCELLED);
            rental.setReturnDate(LocalDateTime.now());
            
            // Mark car as available
            carService.updateCarAvailability(rental.getCar().getId(), true);
            
            return rentalRepository.save(rental);
        }
        return null;
    }
    
    public boolean isCarAvailable(Integer carId) {
        Optional<Rental> activeRental = rentalRepository.findActiveRentalByCarId(
            carService.getCarByCarId(carId).get().getId());
        return activeRental.isEmpty();
    }
    
    public List<Rental> getActiveRentalsByCustomerId(Integer customerId) {
        return rentalRepository.findActiveRentalsByCustomerId(customerId);
    }
}