# Car Rental Management System 🚗

A modern full-stack web application for managing car rentals, built with React frontend and Node.js/Express backend.

## Features ✨

### For Customers
- **User Registration & Authentication** - Secure login/signup system
- **Browse Available Cars** - View all available vehicles with details
- **Rent Cars** - Easy car rental with cost calculation
- **Manage Rentals** - View, return, or cancel active rentals
- **Customer Dashboard** - Overview of rental history and statistics

### For Administrators
- **Admin Panel** - Complete car fleet management
- **Add/Edit/Delete Cars** - Manage vehicle inventory
- **View All Rentals** - Monitor all rental activities
- **Real-time Statistics** - Track available cars, rentals, and revenue

## Tech Stack 🛠️

### Frontend
- **React 18** - Modern UI library
- **Material-UI (MUI)** - Beautiful component library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## Getting Started 🚀

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-rental-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   
   Backend (`.env` in backend folder):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/car-rental
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```
   
   Frontend (`.env` in frontend folder):
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start MongoDB**
   ```bash
   mongod
   ```

6. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

7. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```

8. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage 📖

### For Customers
1. **Register** - Create a new account
2. **Login** - Sign in to your account
3. **Browse Cars** - View available vehicles
4. **Rent a Car** - Select a car and specify rental duration
5. **Manage Rentals** - View your rental history and return cars

### For Administrators
1. **Admin Login** - Use admin credentials to access admin panel
2. **Add Cars** - Add new vehicles to the fleet
3. **Manage Inventory** - Edit or remove cars
4. **Monitor Rentals** - View all rental activities
5. **Track Statistics** - Monitor system usage

## API Endpoints 🔌

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get single car
- `POST /api/cars` - Add new car (Admin)
- `PUT /api/cars/:id` - Update car (Admin)
- `DELETE /api/cars/:id` - Delete car (Admin)

### Rentals
- `GET /api/rentals/my-rentals` - Get user's rentals
- `GET /api/rentals/admin` - Get all rentals (Admin)
- `POST /api/rentals/rent` - Rent a car
- `POST /api/rentals/return/:id` - Return a car
- `POST /api/rentals/cancel/:id` - Cancel rental

## Project Structure 📁

```
car-rental-app/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── contexts/    # React contexts
│   │   ├── services/    # API services
│   │   └── App.js       # Main app component
│   └── package.json
└── README.md
```

## Default Admin Credentials 🔑

- **Username**: admin1
- **Password**: 23215

*Note: These are default credentials. In production, change them immediately.*

## Features Implemented ✅

- [x] User authentication (login/register)
- [x] Role-based access control (admin/customer)
- [x] Car management (CRUD operations)
- [x] Car rental system
- [x] Rental management (return/cancel)
- [x] Responsive design
- [x] Real-time data updates
- [x] Input validation
- [x] Error handling
- [x] Modern UI/UX

## Future Enhancements 🔮

- [ ] Payment integration
- [ ] Email notifications
- [ ] Car images and galleries
- [ ] Advanced search and filtering
- [ ] Rental history reports
- [ ] Mobile app
- [ ] Real-time chat support
- [ ] GPS tracking
- [ ] Maintenance scheduling

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License 📄

This project is licensed under the MIT License.

## Support 💬

For support, email support@carrental.com or create an issue in the repository.

---

**Built with ❤️ by the Car Rental Team**