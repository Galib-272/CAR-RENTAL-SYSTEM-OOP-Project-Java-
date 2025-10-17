package com.carrental.repository;

import com.carrental.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    
    Optional<Car> findByCarId(Integer carId);
    
    List<Car> findByIsAvailableTrue();
    
    List<Car> findByIsAvailableFalse();
    
    @Query("SELECT c FROM Car c WHERE c.model LIKE %:model%")
    List<Car> findByModelContaining(String model);
    
    boolean existsByCarId(Integer carId);
}