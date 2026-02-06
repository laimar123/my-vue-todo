<script setup>
// 1. 接收父组件传来的任务对象
defineProps(['todo'])

// 2. 定义我们要发出的信号（删除和切换状态）
const emit = defineEmits(['remove', 'toggle'])
</script>

<template>
  <li :class="{ completed: todo.done }">
    <input 
      type="checkbox" 
      :checked="todo.done" 
      @change="emit('toggle')" 
    />
    <span>{{ todo.text }}</span>
    <button @click="emit('remove')" class="del-btn">删除</button>
  </li>
</template>

<style scoped>
.completed span { text-decoration: line-through; color: gray; }
.del-btn { color: red; margin-left: 10px; cursor: pointer; }
li { display: flex; align-items: center; margin-bottom: 8px; }
</style>