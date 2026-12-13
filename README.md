# MERN CRM Application

A full-stack Customer Relationship Management application built with MongoDB, Express.js, React, and Node.js.

## Features

- User registration and login with bcrypt password hashing
- JWT authentication and protected routes
- Create, read, update, and delete customer records
- Customer status, company, phone, email, and notes
- Frontend and backend input validation
- Modular Express controllers, routes, models, middleware, and database configuration
- Responsive Tailwind CSS interface

## Project Structure

```text
project-root/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── app.js
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── api.js
│       └── App.jsx
└── README.md
```

## Setup

### 1. Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env`, then update `MONGO_URI` and `JWT_SECRET`.

Start MongoDB locally, or set `MONGO_URI` to a MongoDB Atlas connection string.

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Login and receive a JWT |
| GET | `/api/auth/me` | Private | Get the current user |
| GET | `/api/customers` | Private | List customers |
| POST | `/api/customers` | Private | Create a customer |
| GET | `/api/customers/:id` | Private | Get one customer |
| PUT | `/api/customers/:id` | Private | Update a customer |
| DELETE | `/api/customers/:id` | Private | Delete a customer |

Send the login token in protected requests:

```text
Authorization: Bearer <token>
```

## Test in Postman

1. Register: `POST http://localhost:5000/api/auth/register`
2. Login: `POST http://localhost:5000/api/auth/login`
3. Copy the returned token.
4. In the Authorization tab, select Bearer Token and paste the token.
5. Test customer CRUD endpoints.
