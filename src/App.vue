<script setup>
import { ref, computed } from 'vue'

// 1. 数据定义：使用 ref 包裹数组
const newTask = ref('')
const todos = ref([
  { id: 1, text: '学习 Vue 3 核心概念', done: false },
  { id: 2, text: '尝试用 AI 写一段 Prompt', done: true }
])

// 2. 逻辑方法：AI 生成时请检查是否带了 .value
const addTodo = () => {
  if (!newTask.value.trim()) return
  todos.value.push({
    id: Date.now(), // 简单生成唯一ID
    text: newTask.value,
    done: false
  })
  newTask.value = '' // 清空输入框
}

const removeTodo = (id) => {
  todos.value = todos.value.filter(t => t.id !== id)
}

// 3. 计算属性：掌控 AI 的核心（方案 B）
// 注意：只要 todos 里的 done 属性变了，这里会自动重新计算
const activeCount = computed(() => {
  return todos.value.filter(t => !t.done).length
})
</script>

<template>
  <div class="todo-app">
    <h1>我的待办清单 📝</h1>
    
    <div class="input-group">
      <input 
        v-model="newTask" 
        @keyup.enter="addTodo" 
        placeholder="输入任务，按回车添加..."
      />
      <button @click="addTodo">添加</button>
    </div>

    <p>剩余未完成任务：<strong>{{ activeCount }}</strong></p>

    <ul>
      <li v-for="todo in todos" :key="todo.id" :class="{ completed: todo.done }">
        <input type="checkbox" v-model="todo.done" />
        <span>{{ todo.text }}</span>
        <button @click="removeTodo(todo.id)" class="del-btn">删除</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.completed span {
  text-decoration: line-through;
  color: gray;
}
.todo-app { max-width: 400px; margin: 20px auto; font-family: sans-serif; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
li { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.del-btn { color: red; cursor: pointer; }
</style>