const asyncWrapper = require('../utils/asyncWrapper');
const { sendSuccess } = require('../utils/response');
const authService = require('../services/authService');

/**
 * POST /api/auth/register
 */
const register = asyncWrapper(async (req, res) => {
    const { name, email, password, tenantId } = req.body;
    const user = await authService.registerUser({ name, email, password, tenantId });
    sendSuccess(res, user, 201, 'User registered successfully');
});

/**
 * POST /api/auth/login
 */
const login = asyncWrapper(async (req, res) => {
    const { email, password, tenantId } = req.body;
    const result = await authService.loginUser({ email, password, tenantId });
    sendSuccess(res, result, 200, 'Login successful');
});

module.exports = { register, login };
