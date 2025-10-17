package com.carrental.repository;

import com.carrental.entity.Rental;
import com.carrental.entity.Rental.RentalStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RentalRepository extends JpaRepository<Rental, Long> {
    
    List<Rental> findByStatus(RentalStatus status);
    
    List<Rental> findByCustomerCustomerId(Integer customerId);
    
    List<Rental> findByCarCarId(Integer carId);
    
    @Query("SELECT r FROM Rental r WHERE r.car.id = :carId AND r.status = 'ACTIVE'")
    Optional<Rental> findActiveRentalByCarId(Long carId);
    
    @Query("SELECT r FROM Rental r WHERE r.customer.customerId = :customerId AND r.status = 'ACTIVE'")
    List<Rental> findActiveRentalsByCustomerId(Integer customerId);
}