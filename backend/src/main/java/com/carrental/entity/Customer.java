package com.carrental.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "customers")
public class Customer {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Customer name is required")
    @Column(name = "name", nullable = false)
    private String name;
    
    @NotNull(message = "Customer ID is required")
    @Column(name = "customer_id", unique = true, nullable = false)
    private Integer customerId;
    
    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Mobile number must be 10-15 digits")
    @Column(name = "mobile_number", nullable = false)
    private String mobileNumber;
    
    @Column(name = "email")
    private String email;
    
    // Constructors
    public Customer() {}
    
    public Customer(String name, Integer customerId, String mobileNumber) {
        this.name = name;
        this.customerId = customerId;
        this.mobileNumber = mobileNumber;
    }
    
    public Customer(String name, Integer customerId, String mobileNumber, String email) {
        this.name = name;
        this.customerId = customerId;
        this.mobileNumber = mobileNumber;
        this.email = email;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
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
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
}