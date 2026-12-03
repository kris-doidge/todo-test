<script setup>
import { ref } from 'vue'

const model = defineModel({
  type: String,
  default: ''
})

// Emit event when input changes
const emit = defineEmits(['update:modelValue'])

const handleInput = (e) => {
  const value = e.target.value
  model.value = value
  emit('update:modelValue', value)
}

// Handle Enter key press
const handleSubmit = () => {
  if (!model.value.trim()) return
  // Emit the todo text to parent
  emit('submit', model.value)
  model.value = ''
}
</script>

<template>
  <div class="add-todo">
    <input
      type="text"
      v-model="model"
      @input="handleInput"
      @keyup.enter="handleSubmit"
      placeholder="What needs to be done?"
      class="todo-input"
      autocomplete="off"
    />
  </div>
</template>

<style scoped>
.add-todo {
  margin-top: 20px;
}

.todo-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 2px solid #e5e4e7;
  border-radius: 8px;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;
}

.todo-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(170, 59, 255, 0.1);
}

.todo-input::placeholder {
  color: #9ca3af;
}
</style>