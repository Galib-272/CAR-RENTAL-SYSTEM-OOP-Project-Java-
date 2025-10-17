package com.carrental.service;

import com.carrental.entity.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CarService {
    
    @Autowired
    private CarRepository carRepository;
    
    public Car createCar(Car car) {
        return carRepository.save(car);
    }
    
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }
    
    public List<Car> getAvailableCars() {
        return carRepository.findByIsAvailableTrue();
    }
    
    public List<Car> getRentedCars() {
        return carRepository.findByIsAvailableFalse();
    }
    
    public Optional<Car> getCarById(Long id) {
        return carRepository.findById(id);
    }
    
    public Optional<Car> getCarByCarId(Integer carId) {
        return carRepository.findByCarId(carId);
    }
    
    public Car updateCar(Car car) {
        return carRepository.save(car);
    }
    
    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }
    
    public boolean existsByCarId(Integer carId) {
        return carRepository.existsByCarId(carId);
    }
    
    public List<Car> searchCarsByModel(String model) {
        return carRepository.findByModelContaining(model);
    }
    
    public Car updateCarAvailability(Long carId, boolean isAvailable) {
        Optional<Car> carOpt = carRepository.findById(carId);
        if (carOpt.isPresent()) {
            Car car = carOpt.get();
            car.setIsAvailable(isAvailable);
            return carRepository.save(car);
        }
        return null;
    }
}