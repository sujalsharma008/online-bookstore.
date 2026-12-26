# LG6 – Brief 41: Online Bookstore API

RESTful API built with Node.js, Express, MongoDB, Mongoose, JWT, and bcryptjs.

## Business Rules
- **Access Rule:** Only the `admin` role can add (and update/delete) books.
- **Data Rule:** Order `quantity` cannot exceed the book's available `stock` (enforced atomically on order creation).
- **Limit Rule:** An order can be cancelled only before shipping (`status === 'pending'`). Cancelling restores the book stock.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` with your `PORT`, `MONGO_URI`, `JWT_SECRET`, and `ADMIN_KEY` (copy `.env.example`).
3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Register a new user (`customer`, or `admin` with `adminKey`) |
| POST | `/api/auth/login` | Public | Login and receive a JWT token |
| GET | `/api/books` | Authenticated | List all books |
| GET | `/api/books/:id` | Authenticated | Get a single book |
| POST | `/api/books` | Admin | Add a new book (**Access Rule**) |
| PUT | `/api/books/:id` | Admin | Update a book |
| DELETE | `/api/books/:id` | Admin | Delete a book |
| POST | `/api/orders` | Authenticated | Place an order (**Data Rule**) |
| GET | `/api/orders` | Authenticated | Admin: all orders; Customer: own orders |
| GET | `/api/orders/:id` | Owner / Admin | Get a specific order |
| PATCH | `/api/orders/:id/cancel` | Owner / Admin | Cancel before shipping (**Limit Rule**) |
| PATCH | `/api/orders/:id/status` | Admin | Move status `pending` → `shipped` → `delivered`, or `pending` → `cancelled` |

## Postman Tests
1. Start the server.
2. In Postman, import `postman/bookstore.postman_collection.json`.
3. Set the collection variable `adminKey` to the `ADMIN_KEY` in your `.env`.
4. Run the whole collection in order.
