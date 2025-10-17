# Car Rental Management System 🚗💨

A full-stack web application for managing car rentals, built with Spring Boot backend and React frontend.

## Features ✨

### Backend (Spring Boot)
- **RESTful API** with Spring Boot 3.2.0
- **JWT Authentication** with Spring Security
- **JPA/Hibernate** for data persistence
- **H2 Database** for development
- **Input Validation** with Bean Validation
- **CORS Support** for frontend integration

### Frontend (React)
- **Modern React 18** with functional components and hooks
- **React Router** for navigation
- **Responsive Design** with custom CSS
- **Toast Notifications** for user feedback
- **Context API** for state management
- **Axios** for API communication

### Core Functionalities
- **Dual Access Control**
  - Admin panel for fleet management
  - User portal for rental operations
- **Vehicle Management**
  - Add/remove cars
  - Update car details
  - Search and filter cars
- **Rental System**
  - Book car rentals
  - Return cars
  - Track rental history
- **Customer Management**
  - Customer registration
  - Customer information tracking
- **Real-time Updates**
  - Car availability status
  - Rental status tracking

## Technology Stack 🛠️

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security 6**
- **Spring Data JPA**
- **H2 Database**
- **JWT (JSON Web Tokens)**
- **Maven**

### Frontend
- **React 18.2.0**
- **React Router DOM 6.8.1**
- **Axios 1.3.4**
- **React Toastify 9.1.1**
- **Lucide React** (Icons)

## Quick Start 🚀

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6 or higher

### Option 1: Docker (Recommended)
```bash
# Clone the repository
git clone <repository-url>
cd car-rental-system

# Start the application
docker-compose up --build
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Default Credentials 🔐

### Admin Access
- **Username:** admin1
- **Password:** 23215

### User Access
- **Username:** user1
- **Password:** password123

## API Endpoints 📡

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Cars (Admin Only)
- `GET /api/cars` - Get all cars
- `GET /api/cars/available` - Get available cars
- `GET /api/cars/rented` - Get rented cars
- `POST /api/cars` - Create new car
- `PUT /api/cars/{id}` - Update car
- `DELETE /api/cars/{id}` - Delete car

### Rentals
- `GET /api/rentals` - Get all rentals
- `GET /api/rentals/active` - Get active rentals
- `POST /api/rentals` - Create new rental
- `PUT /api/rentals/{id}/return` - Return car
- `PUT /api/rentals/{id}/cancel` - Cancel rental

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer

## Project Structure 📁

```
car-rental-system/
├── backend/
│   ├── src/main/java/com/carrental/
│   │   ├── entity/          # JPA Entities
│   │   ├── repository/      # Data Repositories
│   │   ├── service/         # Business Logic
│   │   ├── controller/      # REST Controllers
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── security/       # Security Configuration
│   │   └── util/           # Utility Classes
│   └── src/main/resources/
│       └── application.yml  # Configuration
├── frontend/
│   ├── src/
│   │   ├── components/     # React Components
│   │   ├── contexts/       # React Contexts
│   │   ├── services/       # API Services
│   │   └── App.js          # Main App Component
│   └── public/             # Static Files
└── docker-compose.yml      # Docker Configuration
```

## Features in Detail 🔍

### Admin Dashboard
- **Car Management**: Add, edit, delete, and view all cars
- **Rental Management**: View all rentals, return cars, cancel rentals
- **Customer Management**: View all customers and their information
- **Real-time Status**: See car availability and rental status

### User Dashboard
- **Browse Cars**: View available cars with search functionality
- **Rent Cars**: Book car rentals with customer information
- **My Rentals**: View personal rental history and manage active rentals
- **Return Cars**: Return rented cars and cancel rentals

### Security Features
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Different access levels for admin and users
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for secure cross-origin requests

## Database Schema 🗄️

### Tables
- **users**: User accounts and authentication
- **cars**: Vehicle information and availability
- **customers**: Customer information
- **rentals**: Rental transactions and history

### Relationships
- One-to-Many: User → Rentals
- One-to-Many: Car → Rentals
- One-to-Many: Customer → Rentals

## Development Team 👨‍💻

| Members | ID | Contribution |
|---------|----|--------------|
| Syed Ahmad Galib | 232-15-272 | Core system architecture |
| Modhusudon Roy | 232-15-687 | Rental logic |
| Sagor Das | 232-15-294 | UI implementation |

## Future Enhancements 🔮

- [ ] Database integration (PostgreSQL/MySQL)
- [ ] Payment system integration
- [ ] Vehicle maintenance tracking
- [ ] Advanced reporting and analytics
- [ ] Mobile application
- [ ] Real-time notifications
- [ ] Image upload for cars
- [ ] GPS tracking integration

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License 📜

**© 2023 Daffodil International University**  
*All Rights Reserved*

This project was developed as part of the academic curriculum at:  
[![DIU](https://img.shields.io/badge/Daffodil_International_University-Official-blue?style=flat&logo=university)](https://daffodilvarsity.edu.bd)

**Academic Disclaimer**:  
This software is developed solely for educational purposes under the supervision of Daffodil International University. Commercial use or redistribution without permission is prohibited.

## Support 💬

For support and questions, please contact the development team or create an issue in the repository.