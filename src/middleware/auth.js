const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const { sendError } = require('../utils/response');

/**
 * Express middleware that verifies a JWT from the Authorization header
 * and attaches the decoded payload to req.user.
 */
const auth = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return sendError(res, 'Access denied — no token provided', 401);
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = { userId: decoded.userId, tenantId: decoded.tenantId };
        next();
    } catch (error) {
        return sendError(res, 'Invalid or expired token', 401);
    }
};

module.exports = auth;
