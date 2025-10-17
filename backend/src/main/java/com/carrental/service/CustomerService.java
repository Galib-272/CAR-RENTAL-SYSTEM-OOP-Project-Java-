package com.carrental.service;

import com.carrental.entity.Customer;
import com.carrental.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomerService {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }
    
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }
    
    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }
    
    public Optional<Customer> getCustomerByCustomerId(Integer customerId) {
        return customerRepository.findByCustomerId(customerId);
    }
    
    public Customer updateCustomer(Customer customer) {
        return customerRepository.save(customer);
    }
    
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }
    
    public boolean existsByCustomerId(Integer customerId) {
        return customerRepository.existsByCustomerId(customerId);
    }
    
    public boolean existsByMobileNumber(String mobileNumber) {
        return customerRepository.existsByMobileNumber(mobileNumber);
    }
}