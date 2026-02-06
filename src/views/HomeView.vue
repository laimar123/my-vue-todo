<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue' // 1. 引入钩子
import { useTodoStore } from '../stores/todo'
import TodoItem from '../components/TodoItem.vue' // 确保路径正确

const store = useTodoStore()
// 使用 storeToRefs 保证 todos 的响应性
const { todos } = storeToRefs(store)

const newTodo = ref('')

function handleAdd() {
  if (newTodo.value.trim()) {
    store.addTodo(newTodo.value) // 调用仓库的动作
    newTodo.value = ''
  }
}

// 2. 页面挂载时自动抓取数据
onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <div class="p-6">
    <div class="flex gap-2 mb-6">
      <input 
        v-model="newTodo" 
        @keyup.enter="handleAdd"
        placeholder="添加新任务..."
        class="flex-1 border p-2 rounded"
      />
      <button 
  @click="handleAdd" 
  :disabled="store.isLoading"
  class="bg-indigo-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
>
  {{ store.isLoading ? '添加中...' : '添加' }}
</button>
    </div>

    <div class="space-y-2">
      <TodoItem 
        v-for="todo in todos" 
        :key="todo.id" 
        :todo="todo"
        @remove="store.removeTodo" 
        @toggle="store.toggleTodo"
      />
    </div>
  </div>
</template>