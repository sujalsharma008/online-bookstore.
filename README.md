# 📚 Online Bookstore

A REST API for an online bookstore built with **Node.js, Express and MongoDB**. Users can register and log in, the admin manages books, and customers place and cancel orders.

Backend Development Fundamentals (BDF) group project · **LG6 · Brief 41**

## ✨ Features

- JWT login with bcrypt password hashing
- Role-based access (`admin` and `customer`)
- Create, view, update and delete books
- Place, view and cancel orders with automatic stock updates
- Central error handling and input validation
- Postman collection with 48 requests

## 📏 Business Rules

| Rule | What it means |
| :--- | :--- |
| **Access rule** | Only the admin can add books |
| **Data rule** | Order quantity cannot exceed the available stock |
| **Limit rule** | An order can be cancelled only before shipping |

Order status moves `pending → shipped → delivered`, or `pending → cancelled`.

## 🛠️ Tech Stack

Node.js · Express · MongoDB · Mongoose · JSON Web Token · bcryptjs · dotenv

## 🚀 Getting Started

You need [Node.js](https://nodejs.org) and a running MongoDB server.

```bash
git clone https://github.com/sujalsharma008/online-bookstore..git bookstore
cd bookstore
npm install
```

Copy `.env.example` to `.env` and set your values:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/online_bookstore_db
JWT_SECRET=your_long_random_secret
ADMIN_KEY=your_admin_key
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

## 🔗 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Register (admin needs `adminKey`) |
| POST | `/api/auth/login` | Public | Log in and get a token |
| GET | `/api/books` | Logged in | List all books |
| GET | `/api/books/:id` | Logged in | View one book |
| POST | `/api/books` | Admin | Add a book |
| PUT | `/api/books/:id` | Admin | Update a book |
| DELETE | `/api/books/:id` | Admin | Delete a book |
| POST | `/api/orders` | Logged in | Place an order |
| GET | `/api/orders` | Logged in | Own orders (admin sees all) |
| GET | `/api/orders/:id` | Owner / Admin | View one order |
| PATCH | `/api/orders/:id/cancel` | Owner / Admin | Cancel a pending order |
| PATCH | `/api/orders/:id/status` | Admin | Change order status |

Protected routes need this header: `Authorization: Bearer <token>`

## 🧪 Testing

1. Start the server.
2. Import `postman/bookstore.postman_collection.json` into Postman.
3. Set the collection variable `adminKey` to the `ADMIN_KEY` in your `.env`.
4. Run the whole collection in order.

With the server running:

```bash
npx newman@6.2.1 run postman/bookstore.postman_collection.json
```

## 📁 Project Structure

```
config/        database connection
controllers/   request logic
middlewares/   authentication, roles, errors
models/        User, Book, Order
routes/        API routes
postman/       test collection
server.js      entry point
```

## 👥 Team

| Role | Member | Work |
| :---: | :--- | :--- |
| 1 | S. Amrutha | Server, database, user model, registration |
| 2 | Tatipally Nithika | Login and token |
| 3 | Ronda Teja Sree | Auth middleware and Access rule |
| 4 | Sujal Sharma | Books and orders CRUD, Limit rule |
| 5 | Vinit Kumar Nayak | Validation, error handling, tests, README, Data rule |

**Guide:** Mr. Joel Prashanth. D, Assistant Professor
