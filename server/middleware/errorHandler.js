const { formatResponse } = require('../utils/helpers');

function notFoundHandler(req, res) {
  res.status(404).json(formatResponse(null, 'Route not found', false));
}

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json(formatResponse(null, message, false));
}

module.exports = {
  notFoundHandler,
  errorHandler
};
