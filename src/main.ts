import { createApp } from 'vue'
import { createPinia } from 'pinia' 
import App from './App.vue'
import './style.css'

const app = createApp(App)
const pinia = createPinia() // 创建 Pinia 实例

app.use(pinia) // 必须挂载插件
app.mount('#app') // 必须挂载到页面