

import {createApp} from 'vue'
import App from './App.vue'
import router from "@/router/index.js";
import {createPinia} from "pinia";


export const baseUrl = 'http://176.119.157.233:8080/api/'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
