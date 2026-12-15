# E-Commerce Product & Order Management REST API

Backend practical project using **Node.js, Express.js, MongoDB and Mongoose**.

## Setup

1. Install Node.js and MongoDB.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set `MONGO_URI`.
4. Start the server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5000`.

## Product API (visible assignment requirements)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/products` | Add product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

Product fields: `productName` (String), `category` (String), `price` (Number), `stock` (Number), `description` (String), `createdAt` (Date).

Validation: productName and category are required, price must be greater than zero, and stock cannot be negative.

## Cart API (starter implementation)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/cart/:userId/items` | Add product to cart |
| GET | `/api/cart/:userId` | View cart |
| DELETE | `/api/cart/:userId/items/:productId` | Remove item |

POST body example:
```json
{ "productId": "PRODUCT_MONGODB_ID", "quantity": 2 }
```

## Order API (starter implementation)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders/:userId` | Place order from cart |
| GET | `/api/orders/:userId` | Get user's orders |

## Product request example

POST `/api/products`:
```json
{
  "productName": "Wireless Mouse",
  "category": "Electronics",
  "price": 599,
  "stock": 20,
  "description": "2.4 GHz wireless mouse"
}
```

## Notes

This is a practical-ready starter, not a claim that every requirement in the full assessment sheet is implemented. The supplied screenshots clearly show the product module and only the heading of the shopping-cart module; share the remaining pages to align the remaining modules exactly with the assessment rubric. Authentication, payment integration, and production-grade transaction handling are not included.
