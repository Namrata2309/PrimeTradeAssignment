const Task = require('../models/Task');

// @desc    Create a new task
// @route   POST /api/v1/tasks
// @access  Private (User/Admin)
exports.createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        // Attach the logged-in user's ID to the task
        const task = await Task.create({
            title,
            description,
            status,
            createdBy: req.user.id
        });

        res.status(201).json({ success: true, data: task });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get all tasks (Users see their own, Admins see all)
// @route   GET /api/v1/tasks
// @access  Private
exports.getTasks = async (req, res) => {
    try {
        let tasks;

        // Admin gets all tasks, regular user gets only their own
        if (req.user.role === 'admin') {
            tasks = await Task.find().populate('createdBy', 'name email');
        } else {
            tasks = await Task.find({ createdBy: req.user.id });
        }

        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Update a task
// @route   PUT /api/v1/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        // Make sure user owns task or is an admin
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to update this task' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Delete a task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        // Make sure user owns task or is an admin
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to delete this task' });
        }

        await task.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};