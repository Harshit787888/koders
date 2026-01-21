import Task from '../model/taskModel.js';

export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ _id: -1   });
        res.send(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const createTask = async (req, res) => {
    const { title, description } = req.body;
    try {
        const newTask = new Task({ title, description, status: 'Pending' });
        await newTask.save();
        res.send(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateTask = async (req, res) => {
    const { status,id } = req.body;
    try {
        await Task.findByIdAndUpdate(id, { status });
        res.send({ message: "Updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a task
export const deleteTask = async (req, res) => {
    const { id } = req.body;
    try {
        await Task.findByIdAndDelete(id);
        res.send({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};