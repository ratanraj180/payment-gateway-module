/**
 * In-memory Transaction Model to mock database operations.
 */
const crypto = require('crypto');

// Initial seed data for demonstration
const transactions = [
  {
    transactionId: 'txn_7a2b9c8d1e3f4g5h',
    amount: 150.00,
    currency: 'USD',
    paymentMethod: 'CREDIT_CARD',
    status: 'COMPLETED',
    customerEmail: 'alice@example.com',
    description: 'SaaS Subscription Plan',
    createdAt: new Date('2026-07-05T10:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-05T10:01:00Z').toISOString()
  },
  {
    transactionId: 'txn_9z8y7x6w5v4u3t2s',
    amount: 45.50,
    currency: 'EUR',
    paymentMethod: 'UPI',
    status: 'PENDING',
    customerEmail: 'bob@example.com',
    description: 'E-commerce Checkout',
    createdAt: new Date('2026-07-06T08:30:00Z').toISOString(),
    updatedAt: new Date('2026-07-06T08:30:00Z').toISOString()
  },
  {
    transactionId: 'txn_3p4q5r6s7t8u9v0w',
    amount: 200.00,
    currency: 'USD',
    paymentMethod: 'DEBIT_CARD',
    status: 'FAILED',
    customerEmail: 'charlie@example.com',
    description: 'Online Course Enrollment',
    createdAt: new Date('2026-07-04T15:20:00Z').toISOString(),
    updatedAt: new Date('2026-07-04T15:21:05Z').toISOString()
  },
  {
    transactionId: 'txn_5a6b7c8d9e0f1g2h',
    amount: 75.00,
    currency: 'USD',
    paymentMethod: 'CREDIT_CARD',
    status: 'REFUNDED',
    customerEmail: 'delta@example.com',
    description: 'Physical Merchandise purchase',
    createdAt: new Date('2026-07-03T11:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-04T09:00:00Z').toISOString()
  }
];

class TransactionModel {
  /**
   * Create a new transaction.
   * @param {Object} data - Transaction data
   * @returns {Object} Created transaction
   */
  static create(data) {
    const transactionId = `txn_${crypto.randomBytes(8).toString('hex')}`;
    const now = new Date().toISOString();
    
    const newTransaction = {
      transactionId,
      amount: Number(data.amount),
      currency: data.currency || 'USD',
      paymentMethod: data.paymentMethod,
      status: data.status || 'PENDING',
      customerEmail: data.customerEmail,
      description: data.description || '',
      createdAt: now,
      updatedAt: now
    };

    transactions.push(newTransaction);
    return newTransaction;
  }

  /**
   * Find a transaction by ID.
   * @param {string} transactionId - Transaction ID
   * @returns {Object|null} The transaction or null
   */
  static findById(transactionId) {
    return transactions.find(t => t.transactionId === transactionId) || null;
  }

  /**
   * Update a transaction's status or other fields.
   * @param {string} transactionId - Transaction ID
   * @param {Object} updates - Fields to update
   * @returns {Object|null} Updated transaction or null
   */
  static update(transactionId, updates) {
    const transactionIndex = transactions.findIndex(t => t.transactionId === transactionId);
    if (transactionIndex === -1) return null;

    transactions[transactionIndex] = {
      ...transactions[transactionIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return transactions[transactionIndex];
  }

  /**
   * Retrieve all transactions, with optional filtering.
   * @param {Object} filters - Query filters (status, currency, customerEmail)
   * @returns {Array} List of matching transactions
   */
  static findAll(filters = {}) {
    let result = [...transactions];

    if (filters.status) {
      result = result.filter(t => t.status.toUpperCase() === filters.status.toUpperCase());
    }
    if (filters.currency) {
      result = result.filter(t => t.currency.toUpperCase() === filters.currency.toUpperCase());
    }
    if (filters.customerEmail) {
      result = result.filter(t => t.customerEmail.toLowerCase() === filters.customerEmail.toLowerCase());
    }

    return result;
  }
}

module.exports = TransactionModel;
