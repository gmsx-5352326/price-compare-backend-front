<template>
  <div class="result">
    <header class="bar">
      <button type="button" class="back" @click="$router.push({ name: 'Home' })">← 返回首页</button>
      <span class="kw">关键词：{{ keyword || '—' }}</span>
    </header>

    <div v-if="loading" class="hint">正在请求后端爬虫…</div>

    <div v-else-if="pageError" class="err-box">{{ pageError }}</div>

    <template v-else>
      <div class="meta">
        <span>接口状态：HTTP {{ httpStatus }}</span>
        <span v-if="attempts != null">轮询尝试：{{ attempts }} 次</span>
        <span v-if="blocked" class="warn">可能被京东拦截，请换 Cookie 或稍后重试</span>
      </div>

      <p v-if="!bizOk" class="warn">业务未成功（ok=false），以下为后端返回内容，便于排查。</p>

      <div v-if="!products.length" class="empty">暂无商品数据</div>

      <ul v-else class="list">
        <li v-for="p in products" :key="p.sku" class="card">
          <a :href="p.url" target="_blank" rel="noopener" class="thumb-wrap">
            <img v-if="p.image" :src="p.image" alt="" class="thumb" />
            <span v-else class="no-img">无图</span>
          </a>
          <div class="body">
            <a :href="p.url" target="_blank" rel="noopener" class="title">{{ p.title || '查看商品' }}</a>
            <div class="row">
              <span class="price">{{ p.price ? '¥' + p.price : '价格 —' }}</span>
              <span class="sku">SKU {{ p.sku }}</span>
            </div>
          </div>
        </li>
      </ul>
    </template>
  </div>
</template>

<script>
import { fetchJdSearch } from '../api/jdSearch'

const STORAGE_KEY = 'jd_search_payload'

export default {
  name: 'ResultPage',
  data() {
    return {
      keyword: '',
      loading: true,
      pageError: '',
      httpStatus: 0,
      bizOk: false,
      blocked: false,
      attempts: null,
      products: [],
    }
  },
  mounted() {
    this.keyword = (this.$route.query.keyword || '').trim()
    if (!this.keyword) {
      this.loading = false
      this.pageError = '缺少关键词，请从首页搜索进入'
      return
    }
    this.applyFromStorageOrFetch()
  },
  methods: {
    applyFromStorageOrFetch() {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) {
        try {
          sessionStorage.removeItem(STORAGE_KEY)
          const { httpOk, status, data } = JSON.parse(raw)
          this.applyPayload(httpOk, status, data)
          this.loading = false
          return
        } catch (e) {
          console.warn('parse jd_search_payload failed', e)
        }
      }
      this.refetch()
    },
    applyPayload(httpOk, status, data) {
      this.httpStatus = status || 0
      this.bizOk = !!(data && data.ok)
      this.blocked = !!(data && data.blocked)
      this.attempts = data && data.attempts != null ? data.attempts : null
      this.products = (data && data.products) || []
      if (!httpOk && status === 503) {
        this.pageError = (data && data.error) || '服务不可用'
      }
    },
    async refetch() {
      this.loading = true
      this.pageError = ''
      try {
        const { ok, status, data } = await fetchJdSearch(this.keyword, 1)
        this.applyPayload(ok, status, data)
        if (!ok && status === 503) {
          this.pageError = (data && data.error) || '服务不可用'
        }
      } catch (e) {
        console.error(e)
        this.pageError = '请求失败，请确认后端已启动'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.result {
  max-width: 880px;
  margin: 0 auto;
  padding: 1rem 1rem 2rem;
}

.bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.back {
  padding: 0.4rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.back:hover {
  background: #f3f4f6;
}

.kw {
  font-weight: 600;
  color: #1e293b;
}

.hint {
  color: #64748b;
  padding: 2rem 0;
  text-align: center;
}

.err-box {
  background: #fef2f2;
  color: #b91c1c;
  padding: 1rem;
  border-radius: 8px;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 1rem;
}

.warn {
  color: #b45309;
}

.empty {
  text-align: center;
  color: #94a3b8;
  padding: 2rem;
  border: 1px dashed #e2e8f0;
  border-radius: 12px;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card {
  display: flex;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  align-items: flex-start;
}

.thumb-wrap {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  text-decoration: none;
  color: #94a3b8;
  font-size: 0.75rem;
}

.thumb {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.body {
  flex: 1;
  min-width: 0;
}

.title {
  display: block;
  color: #0f172a;
  text-decoration: none;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 0.35rem;
}

.title:hover {
  color: #e4393c;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: baseline;
  font-size: 0.875rem;
}

.price {
  color: #e4393c;
  font-weight: 700;
  font-size: 1.05rem;
}

.sku {
  color: #94a3b8;
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
}
</style>
