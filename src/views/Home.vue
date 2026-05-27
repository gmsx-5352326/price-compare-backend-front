<template>
  <div class="home">
    <header class="top-bar">
      <span class="brand">PriceCompare</span>
      <div class="user-area" v-if="isLoggedIn">
        <span class="avatar-dot"></span>
        <span class="user-phone">{{ phoneMasked }}</span>
      </div>
      <router-link v-else :to="{ name: 'Login' }" class="login-link">登录</router-link>
    </header>

    <main class="main">
      <h1 class="tagline">京东商品价格搜索</h1>

      <template v-if="isLoggedIn">
        <div class="mode-row">
          <label class="mode-label" :class="{ on: mode === 'pc' }">
            <input type="radio" v-model="mode" value="pc" />
            <span>PC 模式</span>
          </label>
          <label class="mode-label" :class="{ on: mode === 'auto' }">
            <input type="radio" v-model="mode" value="auto" />
            <span>自动模式</span>
          </label>
        </div>

        <div class="search-row">
          <input
            v-model.trim="keyword" type="text" class="search-input"
            placeholder="输入商品关键词" maxlength="120" @keyup.enter="onSearch"
          />
          <button class="search-btn" :disabled="loading" @click="onSearch">
            {{ loading ? '搜索中…' : '搜索' }}
          </button>
        </div>

        <div v-if="mode === 'pc'" class="pages-row">
          <label>翻页数</label>
          <select v-model.number="pcPages">
            <option v-for="n in 10" :key="n" :value="n">{{ n }} 页</option>
          </select>
        </div>

        <div v-if="loading" class="status">{{ mode === 'pc' ? '请在浏览器窗口登录京东，搜索完成后浏览器保持打开…' : '浏览器正在操作中，请稍候…' }}</div>
        <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
      </template>

      <div v-else class="login-prompt">
        <p>请先登录后使用搜索功能</p>
        <router-link :to="{ name: 'Login' }" class="go-login">登录</router-link>
      </div>

      <div class="feature-grid">
        <div class="feature-card" v-for="f in features" :key="f.name" @click="$router.push({ name: f.name })">
          <svg class="f-svg" viewBox="0 0 24 24" v-html="f.icon"></svg>
          <span class="f-label">{{ f.label }}</span>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { fetchJdSearch, fetchJdPcSearch } from '../api/jdSearch'
import { authStore } from '../store/auth'

const FEAT_ICONS = {
  compare: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  history: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  ai: '<circle cx="12" cy="12" r="9"/><path d="M8 12l2 2 4-4"/>',
  monitor: '<path d="M21 12a9 9 0 0 1-9 9m0-18a7 7 0 0 0-7 7"/><circle cx="12" cy="12" r="2"/>',
}

export default {
  name: 'HomePage',
  data() {
    return {
      keyword: '', loading: false, errorMsg: '',
      mode: 'pc', pcPages: 10,
      features: [
        { name: 'Compare', label: '价格对比', icon: FEAT_ICONS.compare },
        { name: 'History', label: '历史价格', icon: FEAT_ICONS.history },
        { name: 'AiAnalysis', label: 'AI 分析', icon: FEAT_ICONS.ai },
        { name: 'Monitor', label: '价格监控', icon: FEAT_ICONS.monitor },
      ],
    }
  },
  computed: {
    isLoggedIn() { return authStore.isLoggedIn },
    phoneMasked() {
      const p = authStore.phone; return p ? p.slice(0, 3) + '****' + p.slice(-4) : ''
    },
  },
  methods: {
    async onSearch() {
      this.errorMsg = ''
      if (!this.keyword) { this.errorMsg = '请输入关键词'; return }
      this.loading = true
      try {
        const fetcher = this.mode === 'pc' ? fetchJdPcSearch : fetchJdSearch
        const args = this.mode === 'pc' ? [this.keyword, this.pcPages] : [this.keyword, 1, this.pcPages]
        const { status, data } = await fetcher(...args)
        if (status === 502) { this.errorMsg = data.hint || data.error || '搜索失败,请重试'; return }
        if (status === 400) { this.errorMsg = data.error || '请求参数错误'; return }
        sessionStorage.setItem('jd_search_payload', JSON.stringify({ httpOk: true, status, data }))
        this.$router.push({ name: 'Result', query: { keyword: this.keyword } })
      } catch (e) {
        this.errorMsg = '无法连接后端,请确认 Flask 已启动'
      } finally { this.loading = false }
    },
  },
}
</script>

<style scoped>
.home { min-height: 100vh; background: #f5f5f7; }
.top-bar { display: flex; align-items: center; justify-content: space-between; padding: 0 1.25rem; height: 50px; background: #fff; border-bottom: 1px solid #eee; }
.brand { font-weight: 700; font-size: 1rem; color: #1a1a2e; letter-spacing: -0.02em; }
.avatar-dot { width: 8px; height: 8px; background: #e4393c; border-radius: 50%; }
.user-area { display: flex; align-items: center; gap: 6px; }
.user-phone { font-size: 0.82rem; color: #64748b; }
.login-link { font-size: 0.85rem; color: #e4393c; text-decoration: none; font-weight: 500; }

.main { max-width: 600px; margin: 0 auto; padding: 6vh 1.25rem 2rem; text-align: center; }
.tagline { font-size: 1.4rem; font-weight: 700; color: #1a1a2e; margin-bottom: 1.5rem; }

.mode-row { display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 1rem; }
.mode-label { font-size: 0.82rem; color: #94a3b8; cursor: pointer; display: flex; align-items: center; gap: 4px; }
.mode-label.on { color: #e4393c; }
.mode-label input { accent-color: #e4393c; }

.search-row { display: flex; gap: 0.5rem; justify-content: center; }
.search-input { flex: 1; max-width: 420px; height: 46px; padding: 0 1.1rem; font-size: 0.95rem; border: 1.5px solid #e2e8f0; border-radius: 12px; outline: none; background: #fff; }
.search-input:focus { border-color: #e4393c; box-shadow: 0 0 0 3px rgba(228,57,60,0.08); }

.search-btn { height: 46px; padding: 0 1.5rem; font-size: 0.9rem; font-weight: 600; color: #fff; background: #e4393c; border: none; border-radius: 12px; cursor: pointer; white-space: nowrap; }
.search-btn:hover:not(:disabled) { background: #cc3336; }
.search-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.pages-row { margin-top: 0.75rem; font-size: 0.82rem; color: #64748b; display: flex; align-items: center; justify-content: center; gap: 0.4rem; }
.pages-row select { padding: 0.25rem 0.5rem; border: 1px solid #d1d5db; border-radius: 6px; font-size: 0.82rem; outline: none; background: #fff; }

.status { margin-top: 0.75rem; color: #64748b; font-size: 0.8rem; }
.error { margin-top: 0.75rem; color: #e4393c; font-size: 0.82rem; }

.login-prompt { margin: 2rem 0; }
.login-prompt p { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1rem; }
.go-login { display: inline-block; padding: 0.55rem 2.5rem; background: #e4393c; color: #fff; text-decoration: none; border-radius: 10px; font-size: 0.9rem; font-weight: 500; }

.feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; margin-top: 2.5rem; }
.feature-card { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem 0.4rem; background: #fff; border-radius: 12px; cursor: pointer; border: 1px solid #f1f5f9; transition: border-color 0.15s, box-shadow 0.15s; }
.feature-card:hover { border-color: #fecaca; box-shadow: 0 2px 12px rgba(0,0,0,0.04); }

.f-svg { width: 26px; height: 26px; fill: none; stroke: #e4393c; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.f-label { font-size: 0.72rem; color: #475569; font-weight: 500; }
</style>
