const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string, tenantId: string }} data
 * @returns {Promise<Object>} — created user (without password)
 */
const registerUser = async ({ name, email, password, tenantId }) => {
    // Check if user already exists within this tenant
    const existing = await User.findOne({ email, tenantId });
    if (existing) {
        const error = new Error('User already exists for this tenant');
        error.statusCode = 409;
        throw error;
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        tenantId,
    });

    // Return user data without password
    const userObj = user.toObject();
    delete userObj.password;
    return userObj;
};

/**
 * Authenticate a user and return a signed JWT.
 * @param {{ email: string, password: string, tenantId: string }} data
 * @returns {Promise<{ user: Object, token: string }>}
 */
const loginUser = async ({ email, password, tenantId }) => {
    // Find user by email + tenantId
    const user = await User.findOne({ email, tenantId });
    if (!user) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    // Sign JWT
    const token = jwt.sign(
        { userId: user._id, tenantId: user.tenantId },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );

    // Return user data (no password) + token
    const userObj = user.toObject();
    delete userObj.password;
    return { user: userObj, token };
};

module.exports = { registerUser, loginUser };
