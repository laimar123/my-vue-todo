<script setup lang="ts">
import { useTodoStore } from '../stores/todo' // 1. 引入仓库

const store = useTodoStore() // 2. 实例化
</script>

<template>
  <div class="p-6 max-w-md mx-auto">
    <h2 class="text-2xl font-bold mb-6 text-indigo-600">数据统计报告 📊</h2>
    
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-blue-50 p-4 rounded-lg text-center">
        <p class="text-gray-600 text-sm">总任务数</p>
        <p class="text-3xl font-bold text-blue-600">{{ store.totalCount }}</p>
      </div>

      <div class="bg-green-50 p-4 rounded-lg text-center">
        <p class="text-gray-600 text-sm">已完成</p>
        <p class="text-3xl font-bold text-green-600">{{ store.completedCount }}</p>
      </div>
    </div>

    <div class="mt-8">
      <p class="mb-2 text-sm text-gray-500">完成进度</p>
      <div class="w-full bg-gray-200 rounded-full h-4">
        <div 
          class="bg-indigo-500 h-4 rounded-full transition-all duration-500"
          :style="{ width: (store.completedCount / store.totalCount * 100) + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>