/**
 * Send a successful JSON response.
 * @param {import('express').Response} res
 * @param {*}      data       — payload to send
 * @param {number} statusCode — HTTP status (default 200)
 * @param {string} message    — optional human-readable message
 */
const sendSuccess = (res, data = null, statusCode = 200, message = 'Success') => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};

/**
 * Send an error JSON response.
 * @param {import('express').Response} res
 * @param {string} message    — error description
 * @param {number} statusCode — HTTP status (default 500)
 */
const sendError = (res, message = 'Internal Server Error', statusCode = 500) => {
    return res.status(statusCode).json({
        success: false,
        message,
        data: null,
    });
};

module.exports = { sendSuccess, sendError };
