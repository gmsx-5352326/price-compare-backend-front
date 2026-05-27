<template>
  <div class="page">
    <header class="bar">
      <button class="back" @click="$router.back()">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="title">历史价格</span>
      <span></span>
    </header>

    <div class="search">
      <input v-model="keyword" type="text" placeholder="搜索商品查看历史价格…" @keyup.enter="search" />
      <button @click="search">查询</button>
    </div>

    <div v-if="searched" class="content">
      <div class="chart-card">
        <h4>{{ keyword || '商品名称' }}</h4>
        <svg viewBox="0 0 320 120" class="chart">
          <polyline fill="none" stroke="#e4393c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
            points="0,95 28,88 56,90 84,65 112,55 140,42 168,50 196,30 224,28 252,18 280,22 320,15"/>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e4393c" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#e4393c" stop-opacity="0"/>
          </linearGradient>
          <polygon fill="url(#grad)" points="0,120 0,95 28,88 56,90 84,65 112,55 140,42 168,50 196,30 224,28 252,18 280,22 320,15 320,120"/>
        </svg>
        <span class="hint">价格走势图 (示例)</span>
      </div>

      <div class="list">
        <h4>历史记录</h4>
        <div v-for="(r, i) in mock" :key="i" class="rec">
          <span class="d">{{ r.date }}</span>
          <span class="p">¥{{ r.price }}</span>
          <span :class="['tr', r.dir]">{{ r.dir === 'up' ? '↑' : r.dir === 'down' ? '↓' : '→' }}</span>
        </div>
      </div>
    </div>

    <p v-else class="empty">输入商品名称查询历史价格走势</p>
  </div>
</template>

<script>
export default {
  name: 'HistoryPage',
  data() {
    return {
      keyword: '', searched: false,
      mock: [
        { date: '2026-05-20', price: '39.00', dir: 'down' },
        { date: '2026-05-18', price: '42.00', dir: 'down' },
        { date: '2026-05-15', price: '45.00', dir: 'up' },
        { date: '2026-05-12', price: '39.90', dir: 'down' },
        { date: '2026-05-08', price: '49.00', dir: 'up' },
        { date: '2026-05-01', price: '44.50', dir: 'equal' },
      ],
    }
  },
  methods: {
    search() { if (this.keyword.trim()) this.searched = true },
  },
}
</script>

<style scoped>
.page { min-height: 100vh; background: #f5f5f7; }
.bar { display: flex; align-items: center; justify-content: space-between; padding: 0 1rem; height: 50px; background: #fff; border-bottom: 1px solid #eee; }
.title { font-weight: 600; font-size: 0.95rem; color: #1a1a2e; }
.back { border: none; background: none; padding: 4px; cursor: pointer; }
.back svg { width: 22px; height: 22px; fill: none; stroke: #64748b; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.search { display: flex; gap: 0.5rem; padding: 1rem; max-width: 560px; margin: 0 auto; }
.search input { flex: 1; padding: 0.55rem 0.75rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.85rem; outline: none; background: #fff; }
.search input:focus { border-color: #1a1a2e; }
.search button { padding: 0.55rem 1rem; background: #1a1a2e; color: #fff; border: none; border-radius: 10px; font-size: 0.85rem; cursor: pointer; }
.empty { text-align: center; color: #94a3b8; padding: 3rem 1rem; font-size: 0.85rem; }

.content { max-width: 600px; margin: 0 auto; padding: 0 1rem 2rem; }
.chart-card { background: #fff; border-radius: 12px; padding: 1.25rem; margin-bottom: 1rem; border: 1px solid #f1f5f9; }
.chart-card h4 { margin: 0 0 0.5rem; font-size: 0.9rem; color: #1a1a2e; }
.chart { width: 100%; height: 120px; }
.hint { display: block; text-align: center; font-size: 0.7rem; color: #cbd5e1; margin-top: 0.25rem; }

.list h4 { font-size: 0.82rem; color: #64748b; margin: 0 0 0.5rem; }
.rec { display: flex; align-items: center; padding: 0.55rem 0.75rem; background: #fff; border-radius: 8px; margin-bottom: 0.3rem; font-size: 0.82rem; }
.d { color: #94a3b8; width: 105px; }
.p { flex: 1; font-weight: 600; color: #e4393c; }
.tr { font-weight: 700; }
.tr.up { color: #16a34a; }
.tr.down { color: #e4393c; }
.tr.equal { color: #94a3b8; }
</style>
