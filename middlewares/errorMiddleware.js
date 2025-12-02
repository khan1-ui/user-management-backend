module.exports = (err, req, res, next) => {
  console.error(err);
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';
  // Mongoose validation
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map(v => v.message).join(', ');
    status = 400;
  }
  // duplicate key
  if (err.code === 11000) {
    message = 'Duplicate field value entered';
    status = 400;
  }
  res.status(status).json({ success: false, message });
};
