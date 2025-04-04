import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import './styles/index.css'
import './styles/themes.css'
// import 'vxe-table/lib/style.css'
import { authService } from './app/auth/store/auth'
import { initApiServices } from './core/shared/lib/http'
import { GlobalToastEventsPlugin } from '@/core/shared/plugins/message'

const app = createApp(App)

// 配置Pinia状态管理
const pinia = createPinia()
// 使用pinia持久化
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

// 配置路由
app.use(router)

// 初始化API服务
initApiServices(authService())

// 注册全局消息插件
app.use(GlobalToastEventsPlugin)

app.mount('#app')
