/**
 * Payment Gateway Controller handling all API operations.
 */
const Transaction = require('../models/transaction');

/**
 * Create Payment - Initiates a transaction.
 * POST /api/payments/create
 */
exports.createPayment = (req, res, next) => {
  try {
    const { amount, currency, paymentMethod, customerEmail, description } = req.body;

    // Create a transaction with PENDING status
    const transaction = Transaction.create({
      amount,
      currency: (currency || 'USD').toUpperCase(),
      paymentMethod: paymentMethod.toUpperCase(),
      status: 'PENDING',
      customerEmail,
      description
    });

    res.status(201).json({
      success: true,
      message: 'Payment initiated successfully. Please verify this payment to complete processing.',
      data: {
        transactionId: transaction.transactionId,
        amount: transaction.amount,
        currency: transaction.currency,
        status: transaction.status,
        customerEmail: transaction.customerEmail,
        createdAt: transaction.createdAt,
        // Helper links to make it interactive/easy to test in a Module Platform context
        simulationUrls: {
          verifyUrl: `/api/payments/verify`,
          statusUrl: `/api/payments/${transaction.transactionId}/status`
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify Payment - Simulates success/failure verification.
 * POST /api/payments/verify
 */
exports.verifyPayment = (req, res, next) => {
  try {
    const { transactionId, status } = req.body;

    const transaction = Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'Transaction not found.'
      });
    }

    if (transaction.status !== 'PENDING') {
      return res.status(400).json({
        success: false,
        error: `Transaction status is '${transaction.status}'. Only PENDING transactions can be verified.`
      });
    }

    // Map payload status (SUCCESS/FAIL) to transaction model status (COMPLETED/FAILED)
    const newStatus = status.toUpperCase() === 'SUCCESS' ? 'COMPLETED' : 'FAILED';
    const updatedTransaction = Transaction.update(transactionId, { status: newStatus });

    res.status(200).json({
      success: true,
      message: `Payment verification simulation completed. Transaction is now ${newStatus}.`,
      data: updatedTransaction
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Refund Payment - Simulates a refund.
 * POST /api/payments/refund
 */
exports.refundPayment = (req, res, next) => {
  try {
    const { transactionId, amount } = req.body;

    const transaction = Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'Transaction not found.'
      });
    }

    if (transaction.status !== 'COMPLETED') {
      return res.status(400).json({
        success: false,
        error: `Only COMPLETED transactions can be refunded. Current status: '${transaction.status}'.`
      });
    }

    const refundAmount = amount !== undefined ? Number(amount) : transaction.amount;

    if (refundAmount > transaction.amount) {
      return res.status(400).json({
        success: false,
        error: `Refund amount (${refundAmount}) exceeds the original transaction amount (${transaction.amount}).`
      });
    }

    const updatedTransaction = Transaction.update(transactionId, {
      status: 'REFUNDED',
      refundedAmount: refundAmount,
      refundedAt: new Date().toISOString()
    });

    res.status(200).json({
      success: true,
      message: `Refund of ${updatedTransaction.currency} ${refundAmount} processed successfully.`,
      data: updatedTransaction
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Payment Status - Retrieves details of a specific transaction.
 * GET /api/payments/:transactionId/status
 */
exports.getPaymentStatus = (req, res, next) => {
  try {
    const { transactionId } = req.params;

    const transaction = Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'Transaction not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Transaction History - Retrieves list of transactions with filtering.
 * GET /api/payments/history
 */
exports.getTransactionHistory = (req, res, next) => {
  try {
    const { status, currency, customerEmail } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (currency) filters.currency = currency;
    if (customerEmail) filters.customerEmail = customerEmail;

    const transactions = Transaction.findAll(filters);

    res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};
