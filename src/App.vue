<template>
  <div id="app">
    <router-view />
    <nav v-show="showTab" class="bottom-nav">
      <router-link v-for="t in tabs" :key="t.name" :to="{ name: t.name }" class="tab" active-class="active">
        <svg class="tab-svg" viewBox="0 0 24 24" v-html="t.icon"></svg>
        <span class="tab-label">
          {{ t.label }}
          <i v-if="t.name === 'Profile' && isLoggedIn" class="dot"></i>
        </span>
      </router-link>
    </nav>
  </div>
</template>

<script>
import { authStore } from './store/auth'

const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  compare: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  ai: '<circle cx="12" cy="12" r="9"/><path d="M8 12l2 2 4-4"/><circle cx="16" cy="8" r="1" fill="currentColor"/>',
  monitor: '<path d="M12 1a9 9 0 0 1 9 9h-2a7 7 0 0 0-7-7V1z"/><path d="M12 5a5 5 0 0 1 5 5h-2a3 3 0 0 0-3-3V5z"/><circle cx="12" cy="12" r="1.5"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
}

export default {
  name: 'App',
  data() {
    return {
      tabs: [
        { name: 'Home', label: '首页', icon: ICONS.home },
        { name: 'Compare', label: '对比', icon: ICONS.compare },
        { name: 'AiAnalysis', label: 'AI分析', icon: ICONS.ai },
        { name: 'Monitor', label: '监控', icon: ICONS.monitor },
        { name: 'Profile', label: '我的', icon: ICONS.user },
      ],
    }
  },
  computed: {
    showTab() {
      return !['Result', 'Login'].includes(this.$route.name)
    },
    isLoggedIn() {
      return authStore.isLoggedIn
    },
  },
}
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif; -webkit-font-smoothing: antialiased; color: #1e293b; background: #f5f5f7; }
#app { padding-bottom: 64px; }

.bottom-nav {
  position: fixed; bottom: 0; left: 0; right: 0; height: 60px;
  display: flex; background: #fff; border-top: 1px solid #e5e7eb;
  z-index: 100; padding-bottom: env(safe-area-inset-bottom);
}

.tab {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  justify-content: center; text-decoration: none; color: #94a3b8;
  font-size: 0.65rem; gap: 3px; transition: color 0.15s;
}
.tab.active { color: #e4393c; }
.tab-svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.tab.active .tab-svg { fill: none; }

.dot {
  display: inline-block; width: 6px; height: 6px; background: #e4393c;
  border-radius: 50%; vertical-align: middle; margin-left: 1px;
}
</style>
