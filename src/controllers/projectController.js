const asyncWrapper = require('../utils/asyncWrapper');
const { sendSuccess } = require('../utils/response');
const projectService = require('../services/projectService');

/**
 * POST /api/projects
 */
const createProject = asyncWrapper(async (req, res) => {
    const { title, description, status } = req.body;
    const { userId, tenantId } = req.user;

    const project = await projectService.createProject({
        title,
        description,
        status,
        tenantId,
        ownerId: userId,
    });

    sendSuccess(res, project, 201, 'Project created successfully');
});

/**
 * GET /api/projects
 */
const getAllProjects = asyncWrapper(async (req, res) => {
    const projects = await projectService.getAllProjects(req.user.tenantId);
    sendSuccess(res, projects, 200, 'Projects retrieved successfully');
});

/**
 * GET /api/projects/:id
 */
const getProjectById = asyncWrapper(async (req, res) => {
    const project = await projectService.getProjectById(
        req.params.id,
        req.user.tenantId
    );
    sendSuccess(res, project, 200, 'Project retrieved successfully');
});

/**
 * PUT /api/projects/:id
 */
const updateProject = asyncWrapper(async (req, res) => {
    const { title, description, status } = req.body;
    const project = await projectService.updateProject(
        req.params.id,
        req.user.tenantId,
        req.user.userId,
        { title, description, status }
    );
    sendSuccess(res, project, 200, 'Project updated successfully');
});

/**
 * DELETE /api/projects/:id
 */
const deleteProject = asyncWrapper(async (req, res) => {
    await projectService.deleteProject(
        req.params.id,
        req.user.tenantId,
        req.user.userId
    );
    sendSuccess(res, null, 200, 'Project deleted successfully');
});

module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject,
};
