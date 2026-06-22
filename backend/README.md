# Lab Management System - ASP.NET Backend

This is the backend API for the Lab Resource Management System, built with ASP.NET Core and Entity Framework Core.

## Features
- **Authentication**: JWT-ready (currently simple role-based login).
- **Inventory Management**: CRUD operations for lab equipment.
- **Request System**: Handles both Equipment and Lab Booking requests.
- **Persistence**: SQLite database (`lab_management.db`).
- **CORS Enabled**: Allowed all origins for local development.

## Tech Stack
- **Framework**: .NET 10.0 Web API
- **ORM**: Entity Framework Core
- **Database**: SQLite
- **Documentation**: Swagger/OpenAPI

## How to Run
1. Navigate to the project directory:
   ```bash
   cd backend/LabManagement.Api
   ```
2. Run the application:
   ```bash
   dotnet run
   ```
3. Access Swagger UI:
   Navigate to `https://localhost:7198/swagger` (check console for exact port) to test the APIs.

## API Endpoints
- `POST /api/Auth/login`: User login
- `GET /api/Equipment`: Get all equipment
- `POST /api/Equipment`: Add new equipment
- `GET /api/Requests`: Get all student requests
- `PUT /api/Requests/{id}/status`: Update request status (Approve/Reject)
