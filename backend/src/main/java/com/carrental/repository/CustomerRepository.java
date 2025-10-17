package com.carrental.repository;

import com.carrental.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    
    Optional<Customer> findByCustomerId(Integer customerId);
    
    boolean existsByCustomerId(Integer customerId);
    
    boolean existsByMobileNumber(String mobileNumber);
}