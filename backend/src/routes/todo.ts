import { Router, Request, Response } from 'express';
import Todo from '../models/Todo';
import { ObjectId } from 'mongodb';

const router = Router();

// GET all todos
router.get('/', async (req: Request, res: Response) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error: any) {
    console.error('Error fetching todos:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos',
      message: error.message
    });
  }
});

// GET single todo by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const todoId = new ObjectId(req.params.id);
    const todo = await Todo.findById(todoId);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Todo not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error: any) {
    console.error('Error fetching todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todo',
      message: error.message
    });
  }
});

// POST create new todo
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, completed = false } = req.body;
    
    if (!title || typeof title !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Title is required and must be a string'
      });
    }
    
    const todo = await Todo.create({ title, completed });
    res.status(201).json({
      success: true,
      data: todo
    });
  } catch (error: any) {
    console.error('Error creating todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
      message: error.message
    });
  }
});

// PUT update todo
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const todoId = new ObjectId(req.params.id);
    const { title, completed } = req.body;
    
    let todo = await Todo.findById(todoId);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Todo not found'
      });
    }
    
    // Update only provided fields
    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;
    
    await todo.save();
    
    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error: any) {
    console.error('Error updating todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
      message: error.message
    });
  }
});

// DELETE todo
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const todoId = new ObjectId(req.params.id);
    const todo = await Todo.findByIdAndDelete(todoId);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Todo not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });
  } catch (error: any) {
    console.error('Error deleting todo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
      message: error.message
    });
  }
});

export default router;
