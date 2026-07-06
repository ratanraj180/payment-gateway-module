/**
 * Configuration module for the Payment Gateway API.
 */
module.exports = {
  PORT: process.env.PORT || 3000,
  DEFAULT_CURRENCY: 'USD',
  SUPPORTED_CURRENCIES: ['USD', 'EUR', 'GBP', 'INR', 'CAD'],
  SUPPORTED_PAYMENT_METHODS: ['CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING', 'WALLET']
};
