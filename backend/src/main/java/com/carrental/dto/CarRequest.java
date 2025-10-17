package com.carrental.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class CarRequest {
    
    @NotBlank(message = "Car model is required")
    private String model;
    
    @NotNull(message = "Car ID is required")
    private Integer carId;
    
    @NotNull(message = "Cost per day is required")
    @Positive(message = "Cost per day must be positive")
    private Double costPerDay;
    
    // Constructors
    public CarRequest() {}
    
    public CarRequest(String model, Integer carId, Double costPerDay) {
        this.model = model;
        this.carId = carId;
        this.costPerDay = costPerDay;
    }
    
    // Getters and Setters
    public String getModel() {
        return model;
    }
    
    public void setModel(String model) {
        this.model = model;
    }
    
    public Integer getCarId() {
        return carId;
    }
    
    public void setCarId(Integer carId) {
        this.carId = carId;
    }
    
    public Double getCostPerDay() {
        return costPerDay;
    }
    
    public void setCostPerDay(Double costPerDay) {
        this.costPerDay = costPerDay;
    }
}