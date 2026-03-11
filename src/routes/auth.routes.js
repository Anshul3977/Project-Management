const { Router } = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { register, login } = require('../controllers/authController');

const router = Router();

/**
 * POST /api/auth/register
 */
router.post(
    '/register',
    [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('A valid email is required'),
        body('password')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters'),
        body('tenantId').trim().notEmpty().withMessage('Tenant ID is required'),
    ],
    validate,
    register
);

/**
 * POST /api/auth/login
 */
router.post(
    '/login',
    [
        body('email').isEmail().withMessage('A valid email is required'),
        body('password').notEmpty().withMessage('Password is required'),
        body('tenantId').trim().notEmpty().withMessage('Tenant ID is required'),
    ],
    validate,
    login
);

module.exports = router;
