import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)

// Register all components globally
const modules = import.meta.glob('./components/*.vue', { eager: true })

for (const path in modules) {
    const componentName = path.split('/').pop()?.replace(/\.\w+$/, '')
    if (componentName) {
        app.component(componentName, (modules[path] as any).default)
    }
}

app.use(createPinia())
app.use(router)
app.use(Toast, {
    position: 'top-right',
    timeout: 3000,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    hideProgressBar: false,
    icon: true,
    transition: 'Vue-Toastification__bounce',
    maxToasts: 5,
    newestOnTop: true
})

app.mount('#app')
