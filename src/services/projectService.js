const Project = require('../models/Project');

/**
 * Create a new project scoped to the current tenant.
 */
const createProject = async ({ title, description, status, tenantId, ownerId }) => {
    const project = await Project.create({
        title,
        description,
        status,
        tenantId,
        owner: ownerId,
    });
    return project;
};

/**
 * Get all projects for the current tenant.
 */
const getAllProjects = async (tenantId) => {
    return Project.find({ tenantId }).populate('owner', 'name email');
};

/**
 * Get a single project by ID (tenant-scoped).
 */
const getProjectById = async (projectId, tenantId) => {
    const project = await Project.findOne({ _id: projectId, tenantId }).populate(
        'owner',
        'name email'
    );
    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }
    return project;
};

/**
 * Update a project by ID (tenant-scoped, owner-only).
 */
const updateProject = async (projectId, tenantId, userId, updateData) => {
    const project = await Project.findOne({ _id: projectId, tenantId });

    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }

    // Only the owner can update
    if (project.owner.toString() !== userId) {
        const error = new Error('Forbidden — only the project owner can update this project');
        error.statusCode = 403;
        throw error;
    }

    Object.assign(project, updateData);
    await project.save();
    await project.populate('owner', 'name email');
    return project;
};

/**
 * Delete a project by ID (tenant-scoped, owner-only).
 */
const deleteProject = async (projectId, tenantId, userId) => {
    const project = await Project.findOne({ _id: projectId, tenantId });

    if (!project) {
        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;
    }

    // Only the owner can delete
    if (project.owner.toString() !== userId) {
        const error = new Error('Forbidden — only the project owner can delete this project');
        error.statusCode = 403;
        throw error;
    }

    await project.deleteOne();
    return project;
};

module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject,
};
