import express from 'express';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/taskController.js';

const router = express.Router();

router.get('/', getTasks);
router.post('/create-task', createTask);
router.put('/update-status', updateTask);
router.delete('/delete-task', deleteTask);

export default router;