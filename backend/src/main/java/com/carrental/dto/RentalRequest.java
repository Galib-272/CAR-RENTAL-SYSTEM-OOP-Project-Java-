package com.carrental.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Pattern;

public class RentalRequest {
    
    @NotNull(message = "Car ID is required")
    private Integer carId;
    
    @NotBlank(message = "Customer name is required")
    private String customerName;
    
    @NotNull(message = "Customer ID is required")
    private Integer customerId;
    
    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Mobile number must be 10-15 digits")
    private String mobileNumber;
    
    @NotNull(message = "Rental days is required")
    @Positive(message = "Rental days must be positive")
    private Integer rentalDays;
    
    private String email;
    
    // Constructors
    public RentalRequest() {}
    
    public RentalRequest(Integer carId, String customerName, Integer customerId, 
                        String mobileNumber, Integer rentalDays) {
        this.carId = carId;
        this.customerName = customerName;
        this.customerId = customerId;
        this.mobileNumber = mobileNumber;
        this.rentalDays = rentalDays;
    }
    
    // Getters and Setters
    public Integer getCarId() {
        return carId;
    }
    
    public void setCarId(Integer carId) {
        this.carId = carId;
    }
    
    public String getCustomerName() {
        return customerName;
    }
    
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    
    public Integer getCustomerId() {
        return customerId;
    }
    
    public void setCustomerId(Integer customerId) {
        this.customerId = customerId;
    }
    
    public String getMobileNumber() {
        return mobileNumber;
    }
    
    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }
    
    public Integer getRentalDays() {
        return rentalDays;
    }
    
    public void setRentalDays(Integer rentalDays) {
        this.rentalDays = rentalDays;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
}