<template>
  <div class="page">
    <header class="bar">
      <button class="back" @click="$router.back()">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="title">AI 智能分析</span>
      <span></span>
    </header>

    <div class="search">
      <input v-model="keyword" type="text" placeholder="输入商品名称获取 AI 分析…" @keyup.enter="analyze" />
      <button @click="analyze">分析</button>
    </div>

    <div v-if="loading" class="card load">
      <div class="dots"><span></span><span></span><span></span></div>
      <p>AI 分析中…</p>
    </div>

    <div v-else-if="analyzed" class="card result">
      <h3>{{ keyword }}</h3>
      <div class="score">
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="33" fill="none" stroke="#f1f5f9" stroke-width="5"/>
          <circle cx="40" cy="40" r="33" fill="none" stroke="#e4393c" stroke-width="5" stroke-dasharray="160 48" stroke-linecap="round" transform="rotate(-90 40 40)"/>
        </svg>
        <span class="sc-num">75</span>
      </div>
      <p class="sc-label">综合性价比评分</p>

      <div class="insights">
        <div class="item">
          <span class="dot buy"></span>
          <div>
            <strong>购买建议</strong>
            <p>当前价格处于近 30 天低位，建议入手。预计未来一周价格波动不超过 5%。</p>
          </div>
        </div>
        <div class="item">
          <span class="dot trend"></span>
          <div>
            <strong>价格趋势</strong>
            <p>过去 7 天价格持续下降，已跌破历史均价，降价概率 65%。</p>
          </div>
        </div>
        <div class="item">
          <span class="dot coupon"></span>
          <div>
            <strong>优惠分析</strong>
            <p>当前可叠加优惠券及以旧换新补贴，预计到手价约 ¥32。</p>
          </div>
        </div>
      </div>
    </div>

    <p v-else class="empty">输入商品名称，AI 为你分析购买决策</p>
  </div>
</template>

<script>
export default {
  name: 'AiAnalysisPage',
  data() { return { keyword: '', loading: false, analyzed: false } },
  methods: {
    analyze() {
      if (!this.keyword.trim()) return
      this.loading = true; this.analyzed = false
      setTimeout(() => { this.loading = false; this.analyzed = true }, 1800)
    },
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

.card { max-width: 480px; margin: 1rem auto; padding: 1.5rem; background: #fff; border-radius: 14px; border: 1px solid #f1f5f9; }
.card.load { text-align: center; padding: 3rem 1.5rem; }
.card.load p { color: #94a3b8; font-size: 0.85rem; margin-top: 1rem; }

.dots { display: flex; gap: 6px; justify-content: center; }
.dots span { width: 7px; height: 7px; border-radius: 50%; background: #e4393c; animation: b 1.2s infinite ease-in-out; }
.dots span:nth-child(2) { animation-delay: 0.15s; }
.dots span:nth-child(3) { animation-delay: 0.3s; }
@keyframes b { 0%,80%,100%{transform:scale(0.5);opacity:0.3} 40%{transform:scale(1);opacity:1} }

.result h3 { margin: 0 0 0.5rem; font-size: 0.95rem; color: #1a1a2e; text-align: center; }
.score { position: relative; width: 80px; height: 80px; margin: 0 auto; }
.sc-num { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); font-size: 1.3rem; font-weight: 700; color: #e4393c; }
.sc-label { text-align: center; font-size: 0.75rem; color: #94a3b8; margin: 0 0 1rem; }

.insights .item { display: flex; gap: 0.75rem; padding: 0.8rem 0; border-top: 1px solid #f5f5f7; }
.insights .item:first-child { border-top: none; }
.item .dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; margin-top: 3px; }
.dot.buy { background: #e4393c; }
.dot.trend { background: #f59e0b; }
.dot.coupon { background: #3b82f6; }
.item strong { display: block; font-size: 0.82rem; color: #1a1a2e; margin-bottom: 0.15rem; }
.item p { margin: 0; font-size: 0.76rem; color: #64748b; line-height: 1.5; }
</style>
