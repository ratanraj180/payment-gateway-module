/**
 * Main application entry point.
 */
const express = require('express');
const config = require('./config/config');
const paymentRoutes = require('./routes/paymentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Standard middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root landing route for module metadata and status
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Payment Gateway Module',
    version: '1.0.0',
    description: 'A reusable mock payment gateway API module.',
    status: 'ONLINE',
    endpoints: {
      initiatePayment: 'POST /api/payments/create',
      verifyPayment: 'POST /api/payments/verify',
      refundPayment: 'POST /api/payments/refund',
      transactionHistory: 'GET /api/payments/history',
      paymentStatus: 'GET /api/payments/:transactionId/status'
    }
  });
});

// Register payment API routes
app.use('/api/payments', paymentRoutes);

// Fallback for undefined routes (404)
app.use((req, res, next) => {
  const error = new Error(`Endpoint not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Centralized error handler
app.use(errorHandler);

// Start server
app.listen(config.PORT, () => {
  console.log(`=================================================`);
  console.log(` Payment Gateway Module running on port ${config.PORT}`);
  console.log(` Open http://localhost:${config.PORT} to view API status`);
  console.log(`=================================================`);
});
