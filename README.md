# Payment Gateway Module

A lightweight, reusable, and self-contained mock backend **Payment Gateway Module** built with Node.js and Express. It is designed to showcase transaction management flows (Initiate, Verify, Refund, Status, History) using in-memory mock transactions. Perfect for integrating into standard template marketplaces, module libraries, or prototyping transaction systems.

---

## Features

- **Create Payment API**: Initiates a payment transaction in `PENDING` state.
- **Verify Payment API**: Simulates verification checks (success/failure) for a pending transaction.
- **Refund Payment API**: Simulates full or partial refunds for completed transactions.
- **Payment Status API**: Retrieves real-time status and metadata for a specific transaction ID.
- **Transaction History API**: Returns all transactions with options to filter by status, currency, or email.
- **Sample Seed Data**: Pre-loaded with mock transactions for immediate testing.

---

## Folder Structure

```text
├── config/
│   └── config.js            # Configuration settings (Port, supported currencies/methods)
├── controllers/
│   └── paymentController.js # Core business logic for endpoints
├── middleware/
│   ├── errorHandler.js      # Unified JSON error handler
│   └── validator.js         # Payload schema validations
├── models/
│   └── transaction.js       # In-memory transaction model with seed data
├── package.json             # Dependencies and scripts
├── server.js                # App entry point & routing configuration
└── README.md                # Documentation (this file)
```

---

## Setup & Running

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   The server will start on port `3000` (or `PORT` environment variable if specified). Open `http://localhost:3000` to verify it is online.

---

## API Reference

### 1. Module Info
Retrieve module status and available endpoints.
* **Method**: `GET`
* **Endpoint**: `/`
* **Response**: `200 OK`
  ```json
  {
    "name": "Payment Gateway Module",
    "version": "1.0.0",
    "status": "ONLINE",
    "endpoints": { ... }
  }
  ```

---

### 2. Create Payment
Initiate a payment session.
* **Method**: `POST`
* **Endpoint**: `/api/payments/create`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "amount": 99.99,
    "currency": "USD",
    "paymentMethod": "CREDIT_CARD",
    "customerEmail": "john.doe@example.com",
    "description": "Premium Subscription"
  }
  ```
  *(Supported Currencies: `USD`, `EUR`, `GBP`, `INR`, `CAD`)*  
  *(Supported Methods: `CREDIT_CARD`, `DEBIT_CARD`, `UPI`, `NET_BANKING`, `WALLET`)*
* **Response**: `201 Created`
  ```json
  {
    "success": true,
    "message": "Payment initiated successfully...",
    "data": {
      "transactionId": "txn_6a2b8e39f...",
      "amount": 99.99,
      "currency": "USD",
      "status": "PENDING",
      "customerEmail": "john.doe@example.com",
      "createdAt": "2026-07-06T13:30:00.000Z",
      "simulationUrls": {
        "verifyUrl": "/api/payments/verify",
        "statusUrl": "/api/payments/txn_6a2b8e39f.../status"
      }
    }
  }
  ```

---

### 3. Verify Payment (Simulation)
Simulates capturing the payment and verifying with standard response logic.
* **Method**: `POST`
* **Endpoint**: `/api/payments/verify`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "transactionId": "txn_6a2b8e39f...",
    "status": "SUCCESS" // or "FAIL" to simulate failure
  }
  ```
* **Response**: `200 OK` (For Success verification)
  ```json
  {
    "success": true,
    "message": "Payment verification simulation completed. Transaction is now COMPLETED.",
    "data": {
      "transactionId": "txn_6a2b8e39f...",
      "status": "COMPLETED",
      "updatedAt": "2026-07-06T13:32:00.000Z"
    }
  }
  ```

---

### 4. Refund Payment (Simulation)
Process full/partial refund for `COMPLETED` transactions.
* **Method**: `POST`
* **Endpoint**: `/api/payments/refund`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "transactionId": "txn_7a2b9c8d1e3f4g5h",
    "amount": 50.00 // Optional: defaults to full refund if omitted
  }
  ```
* **Response**: `200 OK`
  ```json
  {
    "success": true,
    "message": "Refund of USD 50 processed successfully.",
    "data": {
      "transactionId": "txn_7a2b9c8d1e3f4g5h",
      "amount": 150.00,
      "status": "REFUNDED",
      "refundedAmount": 50.00,
      "refundedAt": "2026-07-06T13:33:00.000Z"
    }
  }
  ```

---

### 5. Get Payment Status
Get the real-time details of a transaction.
* **Method**: `GET`
* **Endpoint**: `/api/payments/:transactionId/status`
* **Response**: `200 OK`
  ```json
  {
    "success": true,
    "data": {
      "transactionId": "txn_7a2b9c8d1e3f4g5h",
      "amount": 150.00,
      "currency": "USD",
      "status": "COMPLETED",
      "customerEmail": "alice@example.com",
      "createdAt": "2026-07-05T10:00:00.000Z",
      "updatedAt": "2026-07-05T10:01:00.000Z"
    }
  }
  ```

---

### 6. Transaction History
Fetch list of all transactions with optional query filters.
* **Method**: `GET`
* **Endpoint**: `/api/payments/history`
* **Query Parameters**:
  - `status`: `PENDING` | `COMPLETED` | `FAILED` | `REFUNDED`
  - `currency`: `USD` | `EUR` | `GBP` etc.
  - `customerEmail`: Filter transactions for a user
* **Response**: `200 OK`
  ```json
  {
    "success": true,
    "count": 4,
    "data": [ ... ]
  }
  ```
