package com.carrental.config;

import com.carrental.entity.Car;
import com.carrental.entity.User;
import com.carrental.service.CarService;
import com.carrental.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private CarService carService;
    
    @Override
    public void run(String... args) throws Exception {
        // Create admin user
        if (!userService.existsByUsername("admin1")) {
            User admin = new User("admin1", "23215", User.Role.ADMIN);
            userService.createUser(admin);
            System.out.println("Admin user created: admin1/23215");
        }
        
        // Create sample user
        if (!userService.existsByUsername("user1")) {
            User user = new User("user1", "password123", User.Role.USER);
            userService.createUser(user);
            System.out.println("Sample user created: user1/password123");
        }
        
        // Create sample cars
        if (carService.getAllCars().isEmpty()) {
            Car car1 = new Car("Toyota Camry", 1001, 50.0);
            Car car2 = new Car("Honda Civic", 1002, 45.0);
            Car car3 = new Car("BMW X5", 1003, 120.0);
            Car car4 = new Car("Mercedes C-Class", 1004, 100.0);
            Car car5 = new Car("Audi A4", 1005, 90.0);
            
            carService.createCar(car1);
            carService.createCar(car2);
            carService.createCar(car3);
            carService.createCar(car4);
            carService.createCar(car5);
            
            System.out.println("Sample cars created");
        }
    }
}