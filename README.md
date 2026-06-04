# Secure Notes

A secure, production-oriented full-stack notes management application built with React, Node.js, Express, and MongoDB. The application demonstrates modern authentication, secure data handling, scalable API design, and clean frontend architecture.

---

## Overview

Secure Notes enables authenticated users to create, manage, search, and organize personal notes while ensuring strict user-level data isolation and secure access control.

The project follows a layered architecture with clear separation of concerns across presentation, business logic, validation, persistence, and authentication layers.

---

## Key Features

### Authentication & Authorization

- JWT-based authentication
- Secure password hashing using bcrypt
- Persistent user sessions
- Protected frontend routes
- Protected backend APIs
- User-level access control and data isolation

### Notes Management

- Create notes
- View notes
- Delete notes
- Search functionality
- Server-side pagination
- User-specific note ownership

### Security

- Password hashing with bcrypt
- JWT access token validation
- Input validation using Zod
- Request payload sanitization
- Environment-based configuration
- Protected API endpoints
- CORS configuration
- Centralized error handling

### User Experience

- Responsive dashboard interface
- Loading and empty states
- Toast-based notifications
- Form validation feedback
- Optimistic and user-friendly interactions

---

# Technology Stack

## Frontend

| Technology      | Purpose                     |
| --------------- | --------------------------- |
| React           | UI Development              |
| Vite            | Build Tool                  |
| React Router    | Client-side Routing         |
| Context API     | Global Authentication State |
| Axios           | API Communication           |
| Tailwind CSS    | Styling                     |
| React Hook Form | Form Management             |
| Zod             | Schema Validation           |

## Backend

| Technology | Purpose                |
| ---------- | ---------------------- |
| Node.js    | Runtime                |
| Express.js | REST API Framework     |
| MongoDB    | Database               |
| Mongoose   | ODM                    |
| JWT        | Authentication         |
| bcrypt     | Password Security      |
| Zod        | Request Validation     |
| dotenv     | Environment Management |
| CORS       | Cross-Origin Security  |

---

# System Architecture

```text
┌─────────────────────┐
│      React App      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Axios HTTP Client   │
│ JWT Interceptors    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Express REST API    │
├─────────────────────┤
│ Authentication      │
│ Validation          │
│ Controllers         │
│ Business Logic      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ MongoDB + Mongoose  │
└─────────────────────┘
```

---

# Project Structure

```text
secure-notes/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── styles/
│   │
│   └── public/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

# Setup Instructions

## Clone Repository

```bash
git clone https://github.com/praveen7674/secure-notes.git
cd secure-notes
```

---

# Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

### Environment Variables

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/secure-notes

JWT_SECRET=your-super-secure-secret

JWT_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:5173
```

### Generate AES Secret Key

Generate a secure 512-bit key:
Algorithm - HS512

````bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

### Start Backend

```bash
npm run dev
````

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_AES_SECRET_KEY=your_secret_key_here
```

### Generate AES Secret Key

Generate a secure 256-bit key:
Algorithm - AES-256

````bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

### Start Frontend

```bash
npm run dev
````

Frontend runs on:

```text
http://localhost:5173
```

---

# API Documentation

## Authentication

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

### Current User

```http
GET /api/auth/me
Authorization: Bearer <token>
```

---

## Notes

### Get Notes

```http
GET /api/notes
Authorization: Bearer <token>
```

Query Parameters:

```text
search
page
limit
```

### Create Note

```http
POST /api/notes
Authorization: Bearer <token>
```

### Delete Note

```http
DELETE /api/notes/:id
Authorization: Bearer <token>
```

---

# Response Standards

All APIs return a consistent response structure.

### Success Response

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

# Security Considerations

- Passwords are hashed using bcrypt
- JWT tokens secure protected routes
- Sensitive configuration stored in environment variables
- Request validation enforced using Zod
- User ownership verified on protected resources
- CORS restrictions applied
- Centralized error handling implemented

---

# License

MIT License
