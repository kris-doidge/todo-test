<script setup>
import { ref } from 'vue'
import TodoItem from './TodoItem.vue'
import AddTodo from './AddTodo.vue'

const todos = ref([])
const filter = ref('all') // all, active, completed

// Filter todos based on selection
const filteredTodos = computed(() => {
  if (filter.value === 'active') {
    return todos.value.filter(todo => !todo.completed)
  } else if (filter.value === 'completed') {
    return todos.value.filter(todo => todo.completed)
  }
  return todos.value
})

// Toggle todo completion
const toggleTodo = (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

// Remove todo
const removeTodo = (id) => {
  todos.value = todos.value.filter(t => t.id !== id)
}

// Add new todo from AddTodo component
const addTodo = (text) => {
  if (!text.trim()) return
  
  const newTodo = {
    id: Date.now(),
    text: text.trim(),
    completed: false
  }
  todos.value.push(newTodo)
}

// Clear completed todos
const clearCompleted = () => {
  todos.value = todos.value.filter(t => !t.completed)
}
</script>

<template>
  <div class="todo-list">
    <!-- Filter tabs -->
    <div class="filters">
      <button 
        :class="{ active: filter === 'all' }" 
        @click="filter = 'all'"
      >
        All
      </button>
      <button 
        :class="{ active: filter === 'active' }" 
        @click="filter = 'active'"
      >
        Active
      </button>
      <button 
        :class="{ active: filter === 'completed' }" 
        @click="filter = 'completed'"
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
        @toggle="toggleTodo"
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
  </div>
</template>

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
</style>