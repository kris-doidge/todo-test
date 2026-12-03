<script setup>
import { computed } from 'vue'

const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle', 'remove'])

// Toggle completion status
const toggleTodo = () => {
  emit('toggle', props.todo.id, !props.todo.completed)
}

// Remove todo
const removeTodo = () => {
  emit('remove', props.todo.id)
}

// Computed properties for styling
const isCompleted = computed(() => props.todo.completed)

const completedColor = '#e5e7eb' // light gray
const pendingColor = '#22c55e'   // green for incomplete
</script>

<template>
  <div :class="{ 'completed': isCompleted }" class="todo-item">
    <input
      type="checkbox"
      :checked="isCompleted"
      @change="toggleTodo"
      class="todo-checkbox"
    />
    
    <span class="todo-text" v-html="props.todo.title || ''"></span>
    
    <!-- Delete button -->
    <button 
      @click.stop="removeTodo"
      class="delete-btn"
      title="Delete todo"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  transition: all 0.2s;
  cursor: pointer;
}

.todo-item:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.completed .todo-text {
  text-decoration: line-through;
  color: #9ca3af;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  margin-right: 12px;
  cursor: pointer;
  accent-color: var(--accent);
}

.todo-text {
  flex: 1;
  font-size: 15px;
  color: #374151;
  word-break: break-word;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #9ca3af;
  cursor: pointer;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.delete-btn:hover {
  background-color: #fee2e2;
  color: #dc2626;
}

.todo-item.completed:hover {
  background-color: rgba(170, 59, 255, 0.05);
}
</style>