// Global error handler middleware
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message || err);

  // MongoDB duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(409).json({ message: `Duplicate value for ${field}.` });
  }

  res.status(err.status || 500).json({
    message: err.message || 'Internal server error.'
  });
}

module.exports = errorHandler;
