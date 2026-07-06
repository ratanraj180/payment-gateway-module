/**
 * Request validation middleware functions.
 */
const { SUPPORTED_CURRENCIES, SUPPORTED_PAYMENT_METHODS } = require('../config/config');

/**
 * Validate payment initiation payload.
 */
exports.validateCreatePayment = (req, res, next) => {
  const { amount, currency, paymentMethod, customerEmail } = req.body;

  if (!amount || typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({
      success: false,
      error: 'Invalid amount. Must be a positive number.'
    });
  }

  if (currency && !SUPPORTED_CURRENCIES.includes(currency.toUpperCase())) {
    return res.status(400).json({
      success: false,
      error: `Unsupported currency. Supported currencies: ${SUPPORTED_CURRENCIES.join(', ')}`
    });
  }

  if (!paymentMethod || !SUPPORTED_PAYMENT_METHODS.includes(paymentMethod.toUpperCase())) {
    return res.status(400).json({
      success: false,
      error: `Invalid or missing paymentMethod. Supported methods: ${SUPPORTED_PAYMENT_METHODS.join(', ')}`
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!customerEmail || !emailRegex.test(customerEmail)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid or missing customerEmail address.'
    });
  }

  next();
};

/**
 * Validate payment verification payload.
 */
exports.validateVerifyPayment = (req, res, next) => {
  const { transactionId, status } = req.body;

  if (!transactionId) {
    return res.status(400).json({
      success: false,
      error: 'transactionId is required.'
    });
  }

  if (!status || !['SUCCESS', 'FAIL'].includes(status.toUpperCase())) {
    return res.status(400).json({
      success: false,
      error: 'status is required and must be either SUCCESS or FAIL to simulate verification.'
    });
  }

  next();
};

/**
 * Validate refund payload.
 */
exports.validateRefundPayment = (req, res, next) => {
  const { transactionId, amount } = req.body;

  if (!transactionId) {
    return res.status(400).json({
      success: false,
      error: 'transactionId is required.'
    });
  }

  if (amount !== undefined && (typeof amount !== 'number' || amount <= 0)) {
    return res.status(400).json({
      success: false,
      error: 'Refund amount must be a positive number.'
    });
  }

  next();
};
