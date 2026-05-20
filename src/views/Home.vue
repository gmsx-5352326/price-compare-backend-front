<template>
  <div class="home">
    <header class="top-bar">
      <div class="brand">比价</div>
    </header>

    <main class="main">
      <p class="tagline">一键搜索京东商品价格</p>
      <div class="mode-row">
        <label class="mode-label">
          <input type="radio" v-model="mode" value="pc" />
          PC 模式（复用已打开 Chrome，不关浏览器）
        </label>
        <label class="mode-label">
          <input type="radio" v-model="mode" value="auto" />
          自动模式（自动启停浏览器）
        </label>
      </div>
      <div class="search-row">
        <input
          v-model.trim="keyword"
          type="text"
          class="search-input"
          placeholder="输入商品关键词"
          maxlength="120"
          @keyup.enter="onSearch"
        />
        <button type="button" class="search-btn" :disabled="loading" @click="onSearch">
          {{ loading ? '搜索中…' : '搜索' }}
        </button>
      </div>
      <div v-if="mode === 'pc'" class="pages-row">
        <label>翻页数：</label>
        <select v-model.number="pcPages">
          <option v-for="n in 10" :key="n" :value="n">{{ n }} 页</option>
        </select>
      </div>
      <div v-if="loading && mode === 'pc'" class="status">
        PC 模式：请在浏览器窗口登录京东，搜索完成后浏览器保持打开…
      </div>
      <div v-else-if="loading" class="status">
        浏览器正在操作中，首次使用请在浏览器窗口登录京东…
      </div>
      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
    </main>
  </div>
</template>

<script>
import { fetchJdSearch, fetchJdPcSearch } from '../api/jdSearch'

export default {
  name: 'HomePage',
  data() {
    return {
      keyword: '',
      loading: false,
      errorMsg: '',
      mode: 'pc', // 'pc' | 'auto'
      pcPages: 10,
    }
  },
  methods: {
    async onSearch() {
      this.errorMsg = ''
      if (!this.keyword) {
        this.errorMsg = '请输入关键词'
        return
      }
      this.loading = true
      try {
        const fetcher = this.mode === 'pc' ? fetchJdPcSearch : fetchJdSearch
        const fetchArgs = this.mode === 'pc'
          ? [this.keyword, this.pcPages]
          : [this.keyword, 1, this.pcPages]

        const { status, data } = await fetcher(...fetchArgs)

        if (status === 502) {
          this.errorMsg = data.hint || data.error || '搜索失败，请重试'
          return
        }
        if (status === 400) {
          this.errorMsg = data.error || '请求参数错误'
          return
        }
        sessionStorage.setItem('jd_search_payload', JSON.stringify({
          httpOk: true, status, data,
        }))
        this.$router.push({ name: 'Result', query: { keyword: this.keyword } })
      } catch (e) {
        this.errorMsg = '无法连接后端，请确认 Flask 已启动'
        console.error(e)
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1rem;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.brand {
  font-weight: 700;
  font-size: 1.1rem;
  color: #e4393c;
  letter-spacing: 0.02em;
}

.main {
  max-width: 720px;
  margin: 0 auto;
  padding: 10vh 1.25rem 2rem;
  text-align: center;
}

.mode-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  justify-content: center;
  margin-bottom: 0.75rem;
}

.mode-label {
  font-size: 0.85rem;
  color: #475569;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.mode-label input[type=radio] {
  accent-color: #e4393c;
}

.pages-row {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  color: #475569;
}

.pages-row select {
  padding: 0.3rem 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
  outline: none;
}

.tagline {
  margin: 0 0 1.25rem;
  color: #64748b;
  font-size: 0.9rem;
}

.search-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  align-items: stretch;
}

.search-input {
  flex: 1 1 220px;
  max-width: 480px;
  min-height: 46px;
  padding: 0 1rem;
  font-size: 1rem;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  outline: none;
  background: #fff;
}

.search-input:focus {
  border-color: #e4393c;
  box-shadow: 0 0 0 3px rgba(228, 57, 60, 0.15);
}

.search-btn {
  min-height: 46px;
  padding: 0 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background: #e4393c;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.search-btn:hover:not(:disabled) {
  background: #c9151e;
}

.search-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.status {
  margin-top: 1rem;
  color: #64748b;
  font-size: 0.85rem;
}

.error {
  margin-top: 1rem;
  color: #b91c1c;
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>
