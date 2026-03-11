const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Project title is required'],
            trim: true,
        },
        description: {
            type: String,
            default: '',
            trim: true,
        },
        status: {
            type: String,
            enum: ['todo', 'in_progress', 'done'],
            default: 'todo',
        },
        tenantId: {
            type: String,
            required: [true, 'Tenant ID is required'],
            trim: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true }
);

// Index for fast tenant-scoped queries
projectSchema.index({ tenantId: 1 });

module.exports = mongoose.model('Project', projectSchema);
