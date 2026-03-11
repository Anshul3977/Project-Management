const { sendError } = require('../utils/response');

/**
 * Global Express error-handling middleware.
 * Must have 4 parameters so Express recognises it as an error handler.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, _next) => {
    const statusCode = err.statusCode || 500;

    // Only log full stack for unexpected (5xx) errors
    if (statusCode >= 500) {
        console.error('❌ Server error:', err.stack || err.message);
    } else {
        console.warn(`⚠️  ${statusCode} — ${err.message}`);
    }

    // Mongoose duplicate-key error
    if (err.code === 11000) {
        return sendError(res, 'Duplicate field value — this resource already exists', 409);
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return sendError(res, messages.join(', '), 400);
    }

    const message = err.message || 'Internal Server Error';

    return sendError(res, message, statusCode);
};

module.exports = errorHandler;
