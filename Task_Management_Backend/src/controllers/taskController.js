import Task from '../model/taskModel.js';

// Get all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ _id: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create a task
export const createTask = async (req, res) => {
    const { title, description } = req.body;
    try {
        const newTask = new Task({ title, description, status: 'Pending' });
        await newTask.save();
        res.json(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update task status
export const updateTask = async (req, res) => {
    const { status,id } = req.body;
    try {
        await Task.findByIdAndUpdate(id, { status });
        res.json({ message: "Updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a task
export const deleteTask = async (req, res) => {
    const { id } = req.body;
    try {
        console.log(id);
        await Task.findByIdAndDelete(id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};