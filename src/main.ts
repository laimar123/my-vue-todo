import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia' // 1. 引入 Pinia
import App from './App.vue'
import router from './router'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate' // 1. 引入插件

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate) // 2. 安装插件

const app = createApp(App)

app.use(pinia) // 2. 挂载 Pinia
app.use(router)
app.mount('#app')