import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/tasks.controller.js';

export const taskRouter = Router();
taskRouter.use(auth);
taskRouter.get('/', getTasks);
taskRouter.post('/', createTask);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);
