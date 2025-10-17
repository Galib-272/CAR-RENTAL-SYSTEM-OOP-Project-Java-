package com.carrental.controller;

import com.carrental.dto.CarRequest;
import com.carrental.entity.Car;
import com.carrental.service.CarService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "*")
public class CarController {
    
    @Autowired
    private CarService carService;
    
    @GetMapping
    public ResponseEntity<List<Car>> getAllCars() {
        List<Car> cars = carService.getAllCars();
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<Car>> getAvailableCars() {
        List<Car> cars = carService.getAvailableCars();
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/rented")
    public ResponseEntity<List<Car>> getRentedCars() {
        List<Car> cars = carService.getRentedCars();
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Long id) {
        return carService.getCarById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Car>> searchCars(@RequestParam String model) {
        List<Car> cars = carService.searchCarsByModel(model);
        return ResponseEntity.ok(cars);
    }
    
    @PostMapping
    public ResponseEntity<?> createCar(@Valid @RequestBody CarRequest carRequest) {
        try {
            if (carService.existsByCarId(carRequest.getCarId())) {
                return ResponseEntity.badRequest().body("Car with ID " + carRequest.getCarId() + " already exists");
            }
            
            Car car = new Car(carRequest.getModel(), carRequest.getCarId(), carRequest.getCostPerDay());
            Car createdCar = carService.createCar(car);
            return ResponseEntity.ok(createdCar);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to create car: " + e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCar(@PathVariable Long id, @Valid @RequestBody CarRequest carRequest) {
        try {
            return carService.getCarById(id)
                    .map(existingCar -> {
                        existingCar.setModel(carRequest.getModel());
                        existingCar.setCarId(carRequest.getCarId());
                        existingCar.setCostPerDay(carRequest.getCostPerDay());
                        Car updatedCar = carService.updateCar(existingCar);
                        return ResponseEntity.ok(updatedCar);
                    })
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to update car: " + e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCar(@PathVariable Long id) {
        try {
            if (carService.getCarById(id).isPresent()) {
                carService.deleteCar(id);
                return ResponseEntity.ok("Car deleted successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to delete car: " + e.getMessage());
        }
    }
}