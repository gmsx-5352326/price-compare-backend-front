<template>
  <div class="page">
    <header class="bar">
      <button class="back" @click="$router.back()">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="title">价格监控</span>
      <button class="add" @click="showAdd = true">
        <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </button>
    </header>

    <div v-if="showAdd" class="panel">
      <input v-model="newTitle" type="text" placeholder="商品名称" />
      <div class="pr">
        <input v-model="newTarget" type="number" placeholder="目标价格 ¥" />
        <button @click="addMonitor">确认</button>
      </div>
      <button class="cxl" @click="showAdd = false">取消</button>
    </div>

    <p v-if="list.length === 0 && !showAdd" class="empty">暂无监控商品</p>

    <div class="list">
      <div v-for="(item, idx) in list" :key="idx" class="card">
        <div class="l">
          <div class="thumb"></div>
          <div class="info">
            <p class="nm">{{ item.title }}</p>
            <p class="meta">当前 ¥{{ item.current }} · 目标 ≤¥{{ item.target }}</p>
          </div>
        </div>
        <div class="r">
          <span :class="['tag', item.active ? 'on' : 'off']" @click="item.active = !item.active">
            {{ item.active ? '监控中' : '已暂停' }}
          </span>
          <button class="rm" @click="list.splice(idx, 1)">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MonitorPage',
  data() {
    return {
      showAdd: false, newTitle: '', newTarget: '',
      list: [
        { title: '狼蛛 S28 鼠标', current: '39', target: '35', active: true },
        { title: '罗技 G502 鼠标', current: '199', target: '180', active: true },
      ],
    }
  },
  methods: {
    addMonitor() {
      if (!this.newTitle.trim() || !this.newTarget) return
      this.list.push({ title: this.newTitle, current: '—', target: this.newTarget, active: true })
      this.newTitle = ''; this.newTarget = ''; this.showAdd = false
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
.add { border: none; background: none; padding: 4px; cursor: pointer; }
.add svg { width: 22px; height: 22px; fill: none; stroke: #1a1a2e; stroke-width: 2; stroke-linecap: round; }

.panel { max-width: 380px; margin: 0.75rem auto; padding: 1rem; background: #fff; border-radius: 12px; border: 1px solid #f1f5f9; }
.panel input { width: 100%; padding: 0.55rem 0.75rem; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 0.82rem; outline: none; margin-bottom: 0.4rem; box-sizing: border-box; }
.panel input:focus { border-color: #1a1a2e; }
.pr { display: flex; gap: 0.4rem; }
.pr input { flex: 1; }
.pr button { padding: 0.55rem 0.9rem; background: #1a1a2e; color: #fff; border: none; border-radius: 8px; font-size: 0.82rem; cursor: pointer; }
.cxl { display: block; margin: 0.4rem auto 0; background: none; border: none; color: #94a3b8; font-size: 0.75rem; cursor: pointer; }

.empty { text-align: center; color: #94a3b8; padding: 3rem 1rem; font-size: 0.85rem; }

.list { max-width: 520px; margin: 0 auto; padding: 0.5rem 1rem; }
.card { display: flex; align-items: center; justify-content: space-between; padding: 0.7rem 0.75rem; background: #fff; border-radius: 10px; margin-bottom: 0.4rem; border: 1px solid #f1f5f9; }
.l { display: flex; align-items: center; gap: 0.5rem; flex: 1; min-width: 0; }
.thumb { width: 38px; height: 38px; background: #f5f5f7; border-radius: 6px; flex-shrink: 0; }
.info { min-width: 0; }
.nm { margin: 0; font-size: 0.82rem; color: #1a1a2e; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.meta { margin: 0.15rem 0 0; font-size: 0.7rem; color: #94a3b8; }
.r { display: flex; align-items: center; gap: 0.4rem; flex-shrink: 0; }
.tag { padding: 0.25rem 0.55rem; border-radius: 5px; font-size: 0.7rem; cursor: pointer; }
.tag.on { background: #dcfce7; color: #16a34a; }
.tag.off { background: #f1f5f9; color: #94a3b8; }
.rm { background: none; border: none; padding: 2px; cursor: pointer; }
.rm svg { width: 16px; height: 16px; fill: none; stroke: #cbd5e1; stroke-width: 1.8; stroke-linecap: round; }
</style>
