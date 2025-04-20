# Car Rental Management System 🚗💨

A Java-based console application for managing car rentals, designed with object-oriented principles and clean architecture.

## Features ✨

- **Dual Access Control**
  - Admin panel for fleet management
  - User portal for rental operations
- **Core Functionalities**
  - Vehicle inventory management (add/remove cars)
  - Rental booking system with cost calculation
  - Customer information tracking
  - Detailed transaction records

## Technical Implementation 🛠️

- **Java OOP Concepts**
  - Abstraction through `CarOperations` base class
  - Encapsulation with private class members
  - Polymorphism via method overriding
  - Interfaces for user operations
- **Data Structures**
  - ArrayLists for dynamic collections
  - Custom classes for cars and customers
- **Console UI**
  - Clean menu-driven interface
  - Input validation system

## System Components 🧩

- **App.java**
    ├── Core Framework
    │   ├── CARRENTALSYSTEM (Main driver class)
    │   ├── Admin (Authentication + Fleet Management)
    │   └── User (Customer Portal)
    │
    ├── Data Models
    │   ├── Car (Vehicle Entity)
    │   └── Customer (Renter Profile)
    │
    ├── Operations
    │   ├── CarOperations (Abstract Base)
    │   │   ├── Addcar (Concrete Implementation)
    │   │   ├── Removecar (Concrete Implementation)
    │   │   └── Displaycars (Concrete Implementation)
    │   │
    │   └── Useroperations (Interface)
    │       ├── rentacar()
    │       └── returncar()
    │
    └── Utilities
    ├── About (Developer Info)
    └── Scanner (Input Handler)

## Development Team 👨‍💻

    |--------------------|--------------|--------------------------|
    |      Members       |      ID      |       Contribution       |
    |--------------------|--------------|--------------------------|
    | Syed Ahmad Galib   |  232-15-272  | Core system architecture |
    | Modhusudon Roy     |  232-15-687  | Rental logic             |
    | Sagor Das          |  232-15-294  | UI implementation        |
    |--------------------|--------------|--------------------------|

## Future Enhancements 🔮

- Database integration for persistent storage
- Payment system simulation
- Vehicle maintenance tracking

## 📜 Copyright Notice

 **© 2023 Daffodil International University**  
 *All Rights Reserved*

 This project was developed as part of the academic curriculum at:  
 [![DIU](https://img.shields.io/badge/Daffodil_International_University-Official-blue?style=flat&logo=university)](https://daffodilvarsity.edu.bd)

 **Academic Disclaimer**:  
 This software is developed solely for educational purposes under the supervision of Daffodil International University. Commercial use or redistribution without permission is prohibited.