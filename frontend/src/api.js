import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// GET all todos
export const getTodos = async () => {
  const response = await api.get('/todos');
  return response.data;
};

// GET single todo by ID
export const getTodoById = async (id: string) => {
  const response = await api.get(`/todos/${id}`);
  return response.data;
};

// POST create new todo
export const createTodo = async (title: string, completed?: boolean) => {
  const response = await api.post('/todos', { title, completed });
  return response.data;
};

// PUT update todo
export const updateTodo = async (id: string, data: { title?: string; completed?: boolean }) => {
  const response = await api.put(`/todos/${id}`, data);
  return response.data;
};

// DELETE todo
export const deleteTodo = async (id: string) => {
  const response = await api.delete(`/todos/${id}`);
  return response.data;
};

export default api;
