const { validationResult } = require('express-validator');

/**
 * Middleware that checks express-validator results.
 * Returns 422 with an array of error messages if validation fails.
 */
const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map((e) => ({
                field: e.path,
                message: e.msg,
            })),
        });
    }

    next();
};

module.exports = validate;
