/**
 * Routes defining payment endpoints.
 */
const express = require('express');
const router = express.Router();

const paymentController = require('../controllers/paymentController');
const {
  validateCreatePayment,
  validateVerifyPayment,
  validateRefundPayment
} = require('../middleware/validator');

// Create Payment (Initiate)
router.post('/create', validateCreatePayment, paymentController.createPayment);

// Verify Payment (Simulation)
router.post('/verify', validateVerifyPayment, paymentController.verifyPayment);

// Refund Payment (Simulation)
router.post('/refund', validateRefundPayment, paymentController.refundPayment);

// Transaction History
router.get('/history', paymentController.getTransactionHistory);

// Payment Status
router.get('/:transactionId/status', paymentController.getPaymentStatus);

module.exports = router;
