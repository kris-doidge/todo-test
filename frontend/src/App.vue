<script setup lang="jsx">
import { ref } from 'vue'
import AddTodo from './components/AddTodo.vue'
import TodoList from './components/TodoList.vue'

// Filter tabs: all, active, completed
const filter = ref('all')
</script>

<template>
  <div class="app">
    <h1>To-Do List</h1>

    <!-- Filter tabs -->
    <div class="filters">
      <button 
        :class="{ active: filter === 'all' }" 
        @click="filter = 'all'"
      >
        All Tasks
      </button>
      <button 
        :class="{ active: filter === 'active' }" 
        @click="filter = 'active'"
      >
        Active Tasks
      </button>
      <button 
        :class="{ active: filter === 'completed' }" 
        @click="filter = 'completed'"
      >
        Completed Tasks
      </button>
    </div>

    <!-- Add new todo -->
    <AddTodo />

    <!-- Todo list -->
    <TodoList filter="all" :filter="filter" />
  </div>
</template>

<style scoped>
.app {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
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
  color: #aa3bff;
}

.filters button.active {
  background-color: #f4e8ff;
  color: #aa3bff;
  font-weight: 600;
}
</style>