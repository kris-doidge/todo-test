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
  emit('toggle', props.todo.id)
}

// Remove todo
const removeTodo = () => {
  emit('remove', props.todo.id)
}

// Check if todo is completed
const isCompleted = computed(() => props.todo.completed)

// Get completion icon based on status
const getIcon = () => {
  return isCompleted.value ? '✓' : ''
}
</script>

<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="todo-content" @click="toggleTodo">
      <span class="checkmark">{{ getIcon() }}</span>
      <span class="text">{{ todo.text }}</span>
    </div>
    <button class="remove-btn" @click.stop="removeTodo" title="Remove todo">
      ×
    </button>
  </div>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
  user-select: none;
}

.todo-item:hover {
  background-color: rgba(0, 0, 0, 0.03);
}

.todo-item.completed .text {
  text-decoration: line-through;
  color: #9ca3af;
}

.todo-content {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
}

.checkmark {
  font-size: 18px;
  color: var(--accent);
  opacity: 0;
  transition: opacity 0.2s;
}

.todo-item.completed .checkmark {
  opacity: 1;
}

.text {
  font-size: 16px;
  line-height: 1.4;
  word-break: break-word;
}

.remove-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
  transition: color 0.2s;
}

.remove-btn:hover {
  color: #ef4444;
}
</style>