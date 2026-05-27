import Vue from 'vue'
import Router from 'vue-router'
import Home from '../views/Home.vue'
import Result from '../views/Result.vue'
import Login from '../views/Login.vue'
import Compare from '../views/Compare.vue'
import History from '../views/History.vue'
import AiAnalysis from '../views/AiAnalysis.vue'
import Monitor from '../views/Monitor.vue'
import Profile from '../views/Profile.vue'

Vue.use(Router)

export default new Router({
    routes: [
        { path: '/', name: 'Home', component: Home },
        { path: '/result', name: 'Result', component: Result },
        { path: '/login', name: 'Login', component: Login },
        { path: '/compare', name: 'Compare', component: Compare },
        { path: '/history', name: 'History', component: History },
        { path: '/ai', name: 'AiAnalysis', component: AiAnalysis },
        { path: '/monitor', name: 'Monitor', component: Monitor },
        { path: '/profile', name: 'Profile', component: Profile },
    ]
})
