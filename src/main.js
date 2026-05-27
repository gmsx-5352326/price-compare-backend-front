import Vue from 'vue'
import App from './App.vue'
import router from './router'
import { authStore } from './store/auth'

Vue.config.productionTip = false

// 从 localStorage 恢复登录态
authStore.restore()

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
