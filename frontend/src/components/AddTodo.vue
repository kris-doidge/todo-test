<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const inputRef = ref(null)

// Focus on mount
defineExpose({
  focus: () => inputRef.value?.focus(),
})

// Submit new todo with Enter key
const handleSubmit = (event) => {
  if (event.key === 'Enter' && inputRef.value?.value) {
    emit('add', inputRef.value.value)
    inputRef.value.value = ''
  }
}
</script>

<template>
  <div class="add-todo">
    <input
      ref="inputRef"
      v-model="newTodoText"
      type="text"
      placeholder="Add a new todo..."
      @keyup.enter="handleSubmit"
      class="todo-input"
      autoComplete="off"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      newTodoText: '',
    }
  },
  emits: ['add'],
}
</script>

<style scoped>
.add-todo {
  display: flex;
  justify-content: center;
}

.todo-input {
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  box-shadow: 0 0 0 2px #e5e7eb;
  transition: all 0.2s;
}

.todo-input:focus {
  outline: none;
  border-color: #aa3bff;
  box-shadow: 0 0 0 4px rgba(170, 59, 255, 0.2);
}
</style>