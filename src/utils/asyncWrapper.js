/**
 * Wraps an async Express route handler so that any thrown error
 * is automatically forwarded to the next() error-handling middleware.
 *
 * @param {Function} fn — async (req, res, next) => { ... }
 * @returns {Function}
 */
const asyncWrapper = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncWrapper;
