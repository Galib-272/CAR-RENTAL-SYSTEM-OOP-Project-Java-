package com.carrental.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

@Entity
@Table(name = "cars")
public class Car {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Car model is required")
    @Column(name = "model", nullable = false)
    private String model;
    
    @NotNull(message = "Car ID is required")
    @Column(name = "car_id", unique = true, nullable = false)
    private Integer carId;
    
    @NotNull(message = "Cost per day is required")
    @Positive(message = "Cost per day must be positive")
    @Column(name = "cost_per_day", nullable = false)
    private Double costPerDay;
    
    @Column(name = "is_available", nullable = false)
    private Boolean isAvailable = true;
    
    // Constructors
    public Car() {}
    
    public Car(String model, Integer carId, Double costPerDay) {
        this.model = model;
        this.carId = carId;
        this.costPerDay = costPerDay;
        this.isAvailable = true;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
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
    
    public Boolean getIsAvailable() {
        return isAvailable;
    }
    
    public void setIsAvailable(Boolean isAvailable) {
        this.isAvailable = isAvailable;
    }
}