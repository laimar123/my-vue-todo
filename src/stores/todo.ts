import { defineStore } from 'pinia'
import { ref, computed } from 'vue' // 引入 computed

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])
  const isLoading = ref(false) // 1. 定义加载状态

  async function addTodo(text: string) {
    isLoading.value = true // 2. 开始请求前，设为 true
    
    try {
      const response = await fetch('http://localhost:3000/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, done: false })
      })
      const savedTodo = await response.json()
      todos.value.push(savedTodo)
    } catch (error) {
      console.error('添加失败:', error)
    } finally {
      isLoading.value = false // 3. 无论成功还是失败，最后都设为 false
    }
  }

  // 2. Getters: 使用 computed 来实现
  const totalCount = computed(() => todos.value.length)
  
  // 我们再加一个：已完成的任务数量
  const completedCount = computed(() => 
    todos.value.filter(t => t.done).length
  )

  

    // 1. 获取所有任务
    async function fetchTodos() {
    try {
        const response = await fetch('http://localhost:3000/todos')
        const data = await response.json()
        // 2. 将服务器返回的数据同步到仓库的 state 中
        todos.value = data
    } catch (error) {
        console.error('获取数据失败:', error)
    }
  }
  // 1. 删除：过滤掉匹配 ID 的项
  async function removeTodo(id: number) {
  isLoading.value = true
  try {
    // 1. 通知服务器删除特定 ID 的数据
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: 'DELETE'
    })
    
    // 2. 服务器删除成功后，本地数组也要同步过滤掉这一项
    todos.value = todos.value.filter(t => t.id !== id)
  } catch (error) {
    console.error('删除失败:', error)
  } finally {
    isLoading.value = false
  }
}

  // 2. 切换：找到匹配项并反转 done 状态
  async function toggleTodo(id: number) {
  // 1. 先在本地找到这个任务，确定它当前的状态
  const todo = todos.value.find(t => t.id === id)
  if (!todo) return

  try {
    // 2. 发送 PATCH 请求，只传需要修改的字段
    const response = await fetch(`http://localhost:3000/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !todo.done }) // 发送反转后的状态
    })

    if (response.ok) {
      // 3. 服务器修改成功后，再更新本地状态
      todo.done = !todo.done
    }
  } catch (error) {
    console.error('更新状态失败:', error)
  }
}

 return { todos,fetchTodos, totalCount, completedCount,isLoading, addTodo, removeTodo, toggleTodo }
}, { persist: true })