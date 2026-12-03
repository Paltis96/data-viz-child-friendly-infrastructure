import './assets/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import { applyUiTheme } from './theme'

applyUiTheme()

createApp(App).mount('#app')
