import { createRouter, createWebHistory } from 'vue-router'
// 注意：如果你还没创建这两个文件，VS Code 可能会报红，先写上
import HomeView from '../views/HomeView.vue'
import StatsView from '../views/StatsView.vue'

const router = createRouter({
  history: createWebHistory(), // 使用 HTML5 模式，URL 看起来很自然
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/stats',
      name: 'stats',
      component: StatsView
    }
  ]
})

export default router