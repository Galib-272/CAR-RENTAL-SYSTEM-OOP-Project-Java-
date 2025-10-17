package com.carrental.controller;

import com.carrental.entity.Customer;
import com.carrental.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {
    
    @Autowired
    private CustomerService customerService;
    
    @GetMapping
    public ResponseEntity<List<Customer>> getAllCustomers() {
        List<Customer> customers = customerService.getAllCustomers();
        return ResponseEntity.ok(customers);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
        return customerService.getCustomerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/customer-id/{customerId}")
    public ResponseEntity<Customer> getCustomerByCustomerId(@PathVariable Integer customerId) {
        return customerService.getCustomerByCustomerId(customerId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<?> createCustomer(@Valid @RequestBody Customer customer) {
        try {
            if (customerService.existsByCustomerId(customer.getCustomerId())) {
                return ResponseEntity.badRequest().body("Customer with ID " + customer.getCustomerId() + " already exists");
            }
            
            Customer createdCustomer = customerService.createCustomer(customer);
            return ResponseEntity.ok(createdCustomer);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to create customer: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCustomer(@PathVariable Long id, @Valid @RequestBody Customer customer) {
        try {
            return customerService.getCustomerById(id)
                    .map(existingCustomer -> {
                        existingCustomer.setName(customer.getName());
                        existingCustomer.setCustomerId(customer.getCustomerId());
                        existingCustomer.setMobileNumber(customer.getMobileNumber());
                        existingCustomer.setEmail(customer.getEmail());
                        Customer updatedCustomer = customerService.updateCustomer(existingCustomer);
                        return ResponseEntity.ok(updatedCustomer);
                    })
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to update customer: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id) {
        try {
            if (customerService.getCustomerById(id).isPresent()) {
                customerService.deleteCustomer(id);
                return ResponseEntity.ok("Customer deleted successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to delete customer: " + e.getMessage());
        }
    }
}