<template>
  <div class="page">
    <header class="bar">
      <button class="back" @click="$router.back()">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="title">价格对比</span>
      <span></span>
    </header>

    <div class="search">
      <input v-model="keyword" type="text" placeholder="搜索商品添加到对比列表…" @keyup.enter="add" />
      <button @click="add">添加</button>
    </div>

    <p v-if="list.length === 0" class="empty">添加商品开始对比，最多 5 个</p>

    <div v-else class="table">
      <div class="hd">
        <span>商品</span><span>平台</span><span>价格</span><span>优惠</span><span></span>
      </div>
      <div v-for="(item, idx) in list" :key="idx" class="row">
        <div class="cell prod">
          <div class="thumb"></div>
          <span class="nm">{{ item.title || '商品 ' + (idx + 1) }}</span>
        </div>
        <span class="cell">京东</span>
        <span class="cell pr">¥{{ item.price || '—' }}</span>
        <span class="cell cp">满{{ item.coupon || '—' }}</span>
        <button class="cell rm" @click="list.splice(idx, 1)">
          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ComparePage',
  data() { return { keyword: '', list: [] } },
  methods: {
    add() {
      if (!this.keyword.trim() || this.list.length >= 5) return
      this.list.push({ title: this.keyword, price: '', coupon: '' }); this.keyword = ''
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

.table { max-width: 660px; margin: 0 auto; padding: 0 1rem 2rem; }
.hd { display: grid; grid-template-columns: 2fr 0.8fr 0.8fr 0.8fr 0.5fr; gap: 0.3rem; font-size: 0.72rem; color: #94a3b8; padding: 0.5rem 0.5rem; border-bottom: 1px solid #eee; }
.hd span { text-align: center; }
.hd span:first-child { text-align: left; }

.row { display: grid; grid-template-columns: 2fr 0.8fr 0.8fr 0.8fr 0.5fr; gap: 0.3rem; align-items: center; padding: 0.6rem 0.5rem; background: #fff; border-radius: 8px; margin-bottom: 0.35rem; font-size: 0.8rem; }
.cell { text-align: center; }
.prod { display: flex; align-items: center; gap: 0.5rem; text-align: left; }
.thumb { width: 36px; height: 36px; background: #f5f5f7; border-radius: 6px; flex-shrink: 0; }
.nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #1e293b; }
.pr { color: #e4393c; font-weight: 600; }
.cp { color: #b45309; font-size: 0.75rem; }
.rm { background: none; border: none; cursor: pointer; padding: 4px; }
.rm svg { width: 18px; height: 18px; fill: none; stroke: #94a3b8; stroke-width: 1.8; stroke-linecap: round; }
</style>
