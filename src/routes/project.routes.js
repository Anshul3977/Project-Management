const { Router } = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject,
} = require('../controllers/projectController');

const router = Router();

// All project routes require authentication
router.use(auth);

/**
 * POST /api/projects
 */
router.post(
    '/',
    [
        body('title').trim().notEmpty().withMessage('Project title is required'),
        body('description').optional().isString(),
        body('status')
            .optional()
            .isIn(['todo', 'in_progress', 'done'])
            .withMessage('Status must be todo, in_progress, or done'),
    ],
    validate,
    createProject
);

/**
 * GET /api/projects
 */
router.get('/', getAllProjects);

/**
 * GET /api/projects/:id
 */
router.get('/:id', getProjectById);

/**
 * PUT /api/projects/:id
 */
router.put(
    '/:id',
    [
        body('title').optional().trim().notEmpty().withMessage('Project title cannot be empty'),
        body('description').optional().isString(),
        body('status')
            .optional()
            .isIn(['todo', 'in_progress', 'done'])
            .withMessage('Status must be todo, in_progress, or done'),
    ],
    validate,
    updateProject
);

/**
 * DELETE /api/projects/:id
 */
router.delete('/:id', deleteProject);

module.exports = router;
