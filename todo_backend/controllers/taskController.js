const Task = require('../models/Task');

// @desc    Get all tasks for user (with pagination, filtering)
exports.getTasks = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const query = { user: req.user._id };
    if (status) query.status = status;
    if (search) query.name = { $regex: search, $options: 'i' };

    const tasks = await Task.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Task.countDocuments(query);

    res.json({
      tasks,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      totalTasks: total,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Create new task
exports.createTask = async (req, res) => {
  try {
    const { name, description, startDate, endDate, totalTask, status } = req.body;
    const task = await Task.create({
      user: req.user._id,
      name,
      description,
      startDate,
      endDate,
      totalTask,
      status,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};