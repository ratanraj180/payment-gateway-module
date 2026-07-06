/**
 * Express error handling middleware.
 * Formats errors systematically into standard JSON responses.
 */
module.exports = (err, req, res, next) => {
  console.error(`[Error Log]`, err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      status: statusCode,
      timestamp: new Date().toISOString()
    }
  });
};
