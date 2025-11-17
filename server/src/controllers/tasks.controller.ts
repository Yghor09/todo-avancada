import { Response } from 'express';
import { Task } from '../models/Task.js';
import { AuthRequest } from '../middleware/auth.js';

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, category, dueDate } = req.body;
    const task = await Task.create({ user: req.userId, title, description, category, dueDate });
    res.status(201).json(task);
  } catch {
    res.status(500).json({ message: 'Erro ao criar tarefa' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    const { category, from, to, completed } = req.query as Record<string, string | undefined>;
    const filter: any = { user: req.userId };

    if (category) filter.category = category;
    if (completed === 'true') filter.completed = true;
    if (completed === 'false') filter.completed = false;

    if (from || to) {
      filter.dueDate = {};
      if (from) filter.dueDate.$gte = new Date(from);
      if (to) filter.dueDate.$lte = new Date(to);
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch {
    res.status(500).json({ message: 'Erro ao buscar tarefas' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const task = await Task.findOneAndUpdate({ _id: id, user: req.userId }, updates, { new: true });
    if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });
    res.json(task);
  } catch {
    res.status(500).json({ message: 'Erro ao atualizar tarefa' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });
    res.status(204).send();
  } catch {
    res.status(500).json({ message: 'Erro ao remover tarefa' });
  }
};
