import { useState, useEffect } from 'react';
import axios from 'axios';
const TaskPage = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');

    const API_URL = 'http://localhost:3000/api/task';

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await axios.get(`${API_URL}`);
            const data = response.data;
            setTasks(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!title.trim() || !desc.trim()) {
            alert("Title and Description are required");
            return;
        }

        await axios.post(`${API_URL}/create-task`, { title, description: desc });
        setTitle('');
        setDesc('');
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await axios.delete(`${API_URL}/delete-task`, {
            data: { id }
        });
        fetchTasks();
    };

    const toggleStatus = async (task) => {
        const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
        await axios.put(`${API_URL}/update-status`, { id: task.id, status: newStatus });
        fetchTasks();
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-2xl font-bold mb-4 text-center">Task Manager</h1>

            <div className="mb-6">
                <form onSubmit={addTask} className="flex gap-2">
                    <input 
                        type="text" 
                        placeholder="Task Title" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        required 
                        className="border p-2 rounded flex-1"
                    />
                    <input 
                        type="text" 
                        placeholder="Description" 
                        value={desc} 
                        onChange={(e) => setDesc(e.target.value)} 
                        required
                        className="border p-2 rounded flex-1"
                    />
                    <button 
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Add
                    </button>
                </form>
            </div>

            <ul className="space-y-2">
                {tasks.map(task => (
                    <li key={task.id} className={` p-3 rounded flex justify-between items-center ${task.status === 'Completed' ? 'bg-gray-100' : ''}`}>
                        <div>
                            <h3 className={`font-semibold ${task.status === 'Completed' ? 'line-through text-gray-500' : ''}`}>
                                {task.title}
                            </h3>
                            <p className="text-sm text-gray-600">{task.description}</p>
                            <span className="text-xs text-gray-500">
                                Status: {task.status}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                                onClick={() => toggleStatus(task)}
                            >
                                {task.status === 'Pending' ? 'Done' : 'Undo'}
                            </button>
                            <button 
                                onClick={() => deleteTask(task.id)} 
                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskPage;