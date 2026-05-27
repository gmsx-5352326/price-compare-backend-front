<template>
  <div class="page">
    <div class="header" :class="{ logged: isLoggedIn }">
      <div class="avatar-ring" v-if="isLoggedIn">
        <span class="initials">{{ initial }}</span>
      </div>
      <div class="avatar-ring off" v-else>
        <svg viewBox="0 0 24 24" class="user-svg"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
      <h3 v-if="isLoggedIn">{{ phone }}</h3>
      <h3 v-else>未登录</h3>
      <p class="sub" v-if="isLoggedIn">已登录 · USER</p>
      <p class="sub" v-else>登录后享受更多服务</p>
      <button v-if="isLoggedIn" class="act logout" @click="handleLogout">退出登录</button>
      <button v-else class="act login" @click="$router.push({ name: 'Login' })">登录 / 注册</button>
    </div>

    <div class="menu">
      <div v-for="m in menus" :key="m.label" class="item" @click="onMenu(m)">
        <svg class="mi-svg" viewBox="0 0 24 24" v-html="m.icon"></svg>
        <span class="mi-label">{{ m.label }}</span>
        <svg class="mi-arr" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </div>

    <p class="ver">PriceCompare v1.0</p>
  </div>
</template>

<script>
import { authStore } from '../store/auth'

const MI = {
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  history: '<circle cx="12" cy="12" r="9"/><polyline points="12 6 12 12 16 14"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  feedback: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  about: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
}

export default {
  name: 'ProfilePage',
  data() {
    return {
      menus: [
        { icon: MI.monitor, label: '我的监控', route: 'Monitor' },
        { icon: MI.history, label: '浏览记录', route: '' },
        { icon: MI.settings, label: '设置', route: '' },
        { icon: MI.feedback, label: '意见反馈', route: '' },
        { icon: MI.about, label: '关于', route: '' },
      ],
    }
  },
  computed: {
    isLoggedIn() { return authStore.isLoggedIn },
    phone() { return authStore.phone },
    initial() { const p = authStore.phone; return p ? p.slice(-2) : '?' },
  },
  methods: {
    onMenu(m) { if (m.route) this.$router.push({ name: m.route }) },
    handleLogout() { authStore.logout(); this.$router.push({ name: 'Home' }) },
  },
}
</script>

<style scoped>
.page { min-height: 100vh; background: #f5f5f7; }
.header { text-align: center; padding: 2.5rem 1rem 2rem; background: #fff; border-bottom: 1px solid #eee; }
.header.logged { background: linear-gradient(180deg, #fafafa 0%, #fff 100%); }
.avatar-ring { width: 60px; height: 60px; border-radius: 50%; background: #1a1a2e; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem; }
.avatar-ring.off { background: #f1f5f9; }
.avatar-ring.off .user-svg { width: 28px; height: 28px; fill: none; stroke: #94a3b8; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.initials { color: #fff; font-size: 1.1rem; font-weight: 700; }
h3 { margin: 0; font-size: 1rem; color: #1a1a2e; font-weight: 600; }
.sub { margin: 0.25rem 0 0.85rem; font-size: 0.78rem; color: #94a3b8; }
.act { padding: 0.45rem 1.8rem; border-radius: 20px; font-size: 0.82rem; cursor: pointer; border: none; font-weight: 500; }
.act.login { background: #1a1a2e; color: #fff; }
.act.logout { background: #fff; color: #64748b; border: 1px solid #e2e8f0; }

.menu { max-width: 460px; margin: 0.75rem auto; padding: 0 1rem; }
.item { display: flex; align-items: center; gap: 0.75rem; padding: 0.8rem 1rem; background: #fff; border-radius: 10px; margin-bottom: 1px; cursor: pointer; border-bottom: 1px solid #f5f5f7; }
.item:active { background: #fafafa; }
.mi-svg { width: 20px; height: 20px; fill: none; stroke: #64748b; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0; }
.mi-label { flex: 1; font-size: 0.88rem; color: #1e293b; }
.mi-arr { width: 16px; height: 16px; fill: none; stroke: #cbd5e1; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.ver { text-align: center; font-size: 0.72rem; color: #cbd5e1; padding: 2rem 0; }
</style>
