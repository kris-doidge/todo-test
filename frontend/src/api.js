import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const todosApi = {
  // Get all todos
  getAll: () => api.get('/api/todos'),
  
  // Get a single todo by ID
  getById: (id) => api.get(`/api/todos/${id}`),
  
  // Create a new todo
  create: (todoData) => api.post('/api/todos', todoData),
  
  // Update an existing todo
  update: (id, todoData) => api.put(`/api/todos/${id}`, todoData),
  
  // Delete a todo
  delete: (id) => api.delete(`/api/todos/${id}`),
}

export default todosApi
