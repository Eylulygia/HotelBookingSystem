# Hotel Booking System

Full-stack hotel booking application: a **Spring Boot** REST API backed by **MySQL**, with a **React** front end for managing customers, rooms, bookings and payments.

## Tech stack

- **Backend:** Java 17, Spring Boot, Spring Data JPA, MySQL
- **Frontend:** React, Axios-style service layer
- **Build:** Maven (wrapper included), npm

## Data model

`Customer` · `Room` · `Booking` · `Payment`

## API (base path `/api`)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/customers`, `/customer/{id}` | List customers / get one |
| POST | `/saveCustomer` | Create or update a customer |
| DELETE | `/deleteCustomer/{id}` | Delete a customer |
| GET | `/rooms`, `/room/{id}` | List rooms / get one |
| POST | `/saveRoom` | Create or update a room |
| DELETE | `/deleteRoom/{id}` | Delete a room |
| GET | `/bookings` | List bookings |
| GET | `/addCustomer/{cusId}/{roomId}/{bookingStatus}/{checkInDate}/{checkOutDate}` | Book a room for a customer |
| DELETE | `/deleteBooking/{id}` | Cancel a booking |
| GET | `/payments` | List payments |
| POST | `/savePayment/{bookingId}` | Record a payment for a booking |
| DELETE | `/deletePayment/{id}` | Delete a payment |

## Run locally

**1. Database**

```sql
CREATE DATABASE hotelbookingsystem;
```

Set your MySQL username and password in `backend/HotelBookingSystem/src/main/resources/application.properties`.

**2. Backend**

```bash
cd backend/HotelBookingSystem
./mvnw spring-boot:run
```

**3. Frontend**

```bash
cd frontend/react-frontend
npm install
npm start
```

The React app runs on `http://localhost:3000` and talks to the API.
