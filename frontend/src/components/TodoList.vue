<script setup>
import { ref, onMounted } from 'vue'
import TodoItem from './TodoItem.vue'
import AddTodo from './AddTodo.vue'

const todos = ref([])
const filter = ref('all') // all, active, completed
const loading = ref(false)
const error = ref(null)
const API_URL = 'https://jsonplaceholder.typicode.com/todos'

// Fetch todos from backend
const fetchTodos = async () => {
  try {
    loading.value = true
    const response = await fetch(API_URL)
    if (!response.ok) {
      throw new Error('Failed to fetch todos')
    }
    const data = await response.json()
    todos.value = data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

// Reload todos when filter changes
const handleFilterChange = () => {
  fetchTodos()
}

// Toggle todo completion via API
const toggleTodo = async (id, completed) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ completed })
    })
    if (!response.ok) {
      throw new Error('Failed to update todo')
    }
    await fetchTodos() // Refresh list after update
  } catch (err) {
    console.error('Error toggling todo:', err)
    error.value = err.message
  }
}

// Remove todo via API
const removeTodo = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) {
      throw new Error('Failed to delete todo')
    }
    await fetchTodos() // Refresh list after deletion
  } catch (err) {
    console.error('Error removing todo:', err)
    error.value = err.message
  }
}

// Add new todo from AddTodo component
const addTodo = async (text) => {
  if (!text.trim()) return
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title: text.trim() })
    })
    
    if (!response.ok) {
      throw new Error('Failed to create todo')
    }
    
    const newTodo = await response.json()
    todos.value.push(newTodo)
  } catch (err) {
    console.error('Error adding todo:', err)
    error.value = err.message
  }
}

// Clear completed todos via API
const clearCompleted = async () => {
  try {
    const response = await fetch(API_URL + '?completed=true', {
      method: 'DELETE'
    })
    
    if (!response.ok) {
      throw new Error('Failed to clear completed todos')
    }
    
    await fetchTodos() // Refresh list after clearing
  } catch (err) {
    console.error('Error clearing completed:', err)
    error.value = err.message
  }
}

// Fetch todos on mount
onMounted(() => {
  fetchTodos()
})
</script>

<template>
  <div class="todo-list">
    <!-- Filter tabs -->
    <div class="filters">
      <button 
        :class="{ active: filter === 'all' }" 
        @click="filter = 'all'; handleFilterChange()"
      >
        All
      </button>
      <button 
        :class="{ active: filter === 'active' }" 
        @click="filter = 'active'; handleFilterChange()"
      >
        Active
      </button>
      <button 
        :class="{ active: filter === 'completed' }" 
        @click="filter = 'completed'; handleFilterChange()"
      >
        Completed
      </button>
    </div>

    <!-- Todo items -->
    <div class="todos">
      <TodoItem 
        v-for="todo in filteredTodos" 
        :key="todo.id"
        :todo="todo"
        @toggle="(id, completed) => toggleTodo(id, completed)"
        @remove="removeTodo"
      />
    </div>

    <!-- Empty state -->
    <div v-if="filteredTodos.length === 0" class="empty-state">
      <p>No todos found</p>
    </div>

    <!-- Footer info -->
    <div class="footer" v-if="todos.length > 0">
      <span>{{ filteredTodos.length }} {{ filteredTodos.length === 1 ? 'item' : 'items' }} left</span>
      <button @click="clearCompleted" class="clear-btn" v-if="todos.some(t => t.completed)">
        Clear completed
      </button>
    </div>

    <!-- Add new todo form -->
    <AddTodo @add="addTodo" />

    <!-- Error message -->
    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="loading">
      <p>Loading...</p>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    filteredTodos() {
      if (this.filter === 'active') {
        return this.todos.filter(todo => !todo.completed)
      } else if (this.filter === 'completed') {
        return this.todos.filter(todo => todo.completed)
      }
      return this.todos
    }
  }
}
</script>

<style scoped>
.todo-list {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e4e7;
  padding-bottom: 10px;
}

.filters button {
  background: none;
  border: none;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  color: #6b6375;
  border-radius: 4px;
  transition: all 0.2s;
}

.filters button:hover {
  background-color: rgba(170, 59, 255, 0.1);
  color: var(--accent);
}

.filters button.active {
  background-color: var(--accent-bg);
  color: var(--accent);
  font-weight: 600;
}

.todos {
  min-height: 200px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #9ca3af;
  font-size: 16px;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #e5e4e7;
  font-size: 13px;
  color: #6b6375;
}

.clear-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--accent);
  font-size: inherit;
}

.clear-btn:hover {
  text-decoration: underline;
}

.error-message {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 8px 16px;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 13px;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #9ca3af;
}
</style>