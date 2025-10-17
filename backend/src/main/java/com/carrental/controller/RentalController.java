package com.carrental.controller;

import com.carrental.dto.RentalRequest;
import com.carrental.entity.*;
import com.carrental.service.RentalService;
import com.carrental.service.CarService;
import com.carrental.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rentals")
@CrossOrigin(origins = "*")
public class RentalController {
    
    @Autowired
    private RentalService rentalService;
    
    @Autowired
    private CarService carService;
    
    @Autowired
    private CustomerService customerService;
    
    @GetMapping
    public ResponseEntity<List<Rental>> getAllRentals() {
        List<Rental> rentals = rentalService.getAllRentals();
        return ResponseEntity.ok(rentals);
    }
    
    @GetMapping("/active")
    public ResponseEntity<List<Rental>> getActiveRentals() {
        List<Rental> rentals = rentalService.getActiveRentals();
        return ResponseEntity.ok(rentals);
    }
    
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Rental>> getRentalsByCustomerId(@PathVariable Integer customerId) {
        List<Rental> rentals = rentalService.getRentalsByCustomerId(customerId);
        return ResponseEntity.ok(rentals);
    }
    
    @GetMapping("/car/{carId}")
    public ResponseEntity<List<Rental>> getRentalsByCarId(@PathVariable Integer carId) {
        List<Rental> rentals = rentalService.getRentalsByCarId(carId);
        return ResponseEntity.ok(rentals);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Rental> getRentalById(@PathVariable Long id) {
        return rentalService.getRentalById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<?> createRental(@Valid @RequestBody RentalRequest rentalRequest) {
        try {
            // Check if car exists and is available
            if (!carService.getCarByCarId(rentalRequest.getCarId()).isPresent()) {
                return ResponseEntity.badRequest().body("Car not found");
            }
            
            if (!rentalService.isCarAvailable(rentalRequest.getCarId())) {
                return ResponseEntity.badRequest().body("Car is not available for rental");
            }
            
            // Validate rental days
            if (rentalRequest.getRentalDays() <= 0 || rentalRequest.getRentalDays() > 60) {
                return ResponseEntity.badRequest().body("Rental days must be between 1 and 60");
            }
            
            // Get or create customer
            Customer customer;
            if (customerService.existsByCustomerId(rentalRequest.getCustomerId())) {
                customer = customerService.getCustomerByCustomerId(rentalRequest.getCustomerId()).get();
            } else {
                customer = new Customer(rentalRequest.getCustomerName(), 
                    rentalRequest.getCustomerId(), rentalRequest.getMobileNumber(), 
                    rentalRequest.getEmail());
                customer = customerService.createCustomer(customer);
            }
            
            // Get car
            Car car = carService.getCarByCarId(rentalRequest.getCarId()).get();
            
            // Calculate total cost
            Double totalCost = car.getCostPerDay() * rentalRequest.getRentalDays();
            
            // Create rental
            Rental rental = new Rental(car, customer, rentalRequest.getRentalDays(), totalCost);
            Rental createdRental = rentalService.createRental(rental);
            
            return ResponseEntity.ok(createdRental);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to create rental: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/return")
    public ResponseEntity<?> returnCar(@PathVariable Long id) {
        try {
            Rental rental = rentalService.returnCar(id);
            if (rental != null) {
                return ResponseEntity.ok("Car returned successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to return car: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelRental(@PathVariable Long id) {
        try {
            Rental rental = rentalService.cancelRental(id);
            if (rental != null) {
                return ResponseEntity.ok("Rental cancelled successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to cancel rental: " + e.getMessage());
        }
    }
}