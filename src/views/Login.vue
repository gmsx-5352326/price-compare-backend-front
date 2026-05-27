<template>
  <div class="login-page">
    <div class="login-card">
      <h2>PriceCompare</h2>
      <p class="sub">{{ isLogin ? '登录账号' : '注册新账号' }}</p>

      <div class="tabs">
        <span :class="{ a: isLogin }" @click="switchTab(true)">登录</span>
        <span :class="{ a: !isLogin }" @click="switchTab(false)">注册</span>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="f">
          <input v-model="phone" type="tel" placeholder="手机号" maxlength="11" />
        </div>
        <div class="f">
          <input v-model="password" type="password" placeholder="密码" />
        </div>
        <div v-if="!isLogin" class="f">
          <input v-model="confirmPwd" type="password" placeholder="确认密码" />
        </div>

        <div class="f captcha-row">
          <input v-model="captchaCode" type="text" placeholder="图片验证码" maxlength="5" autocomplete="off" />
          <img v-if="captchaImage" :src="captchaImage" class="cap-img" @click="refreshCaptcha" title="点击刷新" />
          <span v-else class="cap-load">加载中</span>
        </div>

        <p v-if="errorMsg" class="err">{{ errorMsg }}</p>
        <p v-if="successMsg" class="ok">{{ successMsg }}</p>

        <button type="submit" class="btn" :disabled="submitting">
          {{ submitting ? '提交中…' : (isLogin ? '登录' : '注册') }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { fetchCaptcha, login, register } from '../api/auth'
import { authStore } from '../store/auth'

export default {
  name: 'LoginPage',
  data() {
    return {
      isLogin: true, phone: '', password: '', confirmPwd: '',
      captchaCode: '', captchaToken: '', captchaImage: '',
      errorMsg: '', successMsg: '', submitting: false,
    }
  },
  mounted() {
    if (authStore.isLoggedIn) { this.$router.replace({ name: 'Home' }); return }
    this.refreshCaptcha()
  },
  methods: {
    switchTab(v) { this.isLogin = v; this.errorMsg = ''; this.successMsg = ''; this.captchaCode = ''; this.refreshCaptcha() },
    async refreshCaptcha() {
      this.captchaImage = ''; this.captchaCode = ''
      try { const d = await fetchCaptcha(); this.captchaToken = d.token; this.captchaImage = d.image_base64 }
      catch { this.errorMsg = '验证码加载失败' }
    },
    async handleSubmit() {
      this.errorMsg = ''; this.successMsg = ''
      if (!this.phone || !this.password) { this.errorMsg = '请填写手机号和密码'; return }
      if (this.phone.length !== 11 || !/^\d+$/.test(this.phone)) { this.errorMsg = '请输入有效手机号'; return }
      if (this.password.length < 6) { this.errorMsg = '密码至少6位'; return }
      if (!this.isLogin && this.password !== this.confirmPwd) { this.errorMsg = '两次密码不一致'; return }
      if (!this.captchaCode) { this.errorMsg = '请输入验证码'; return }
      this.submitting = true
      try {
        const api = this.isLogin ? login : register
        const r = await api(this.phone, this.password, this.captchaToken, this.captchaCode)
        if (r.ok) {
          this.successMsg = r.message
          if (this.isLogin) { authStore.login(r.user); setTimeout(() => this.$router.replace({ name: 'Home' }), 600) }
          else { setTimeout(() => this.switchTab(true), 1000) }
        } else { this.errorMsg = r.message || '操作失败'; this.refreshCaptcha() }
      } catch { this.errorMsg = '无法连接后端' }
      finally { this.submitting = false }
    },
  },
}
</script>

<style scoped>
.login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f5f5f7; padding: 1rem; }
.login-card { width: 100%; max-width: 380px; background: #fff; border-radius: 16px; padding: 2.5rem 1.75rem 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
h2 { text-align: center; font-size: 1.3rem; color: #1a1a2e; margin: 0; letter-spacing: -0.02em; }
.sub { text-align: center; color: #94a3b8; font-size: 0.82rem; margin: 0.4rem 0 1.25rem; }
.tabs { display: flex; margin-bottom: 1.25rem; }
.tabs span { flex: 1; text-align: center; padding: 0.55rem 0; font-size: 0.9rem; color: #94a3b8; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.15s; }
.tabs span.a { color: #1a1a2e; border-bottom-color: #1a1a2e; font-weight: 600; }
.f { margin-bottom: 0.75rem; }
.f input { width: 100%; padding: 0.65rem 0.85rem; border: 1.5px solid #e2e8f0; border-radius: 10px; font-size: 0.9rem; outline: none; box-sizing: border-box; }
.f input:focus { border-color: #1a1a2e; }
.captcha-row { display: flex; gap: 0.5rem; }
.captcha-row input { flex: 1; min-width: 0; }
.cap-img { height: 41px; border-radius: 8px; border: 1px solid #e2e8f0; cursor: pointer; }
.cap-load { height: 41px; width: 90px; display: flex; align-items: center; justify-content: center; background: #f5f5f7; border-radius: 8px; font-size: 0.7rem; color: #94a3b8; flex-shrink: 0; }
.btn { width: 100%; padding: 0.7rem; background: #1a1a2e; color: #fff; border: none; border-radius: 10px; font-size: 0.95rem; font-weight: 600; cursor: pointer; margin-top: 0.25rem; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.err { color: #e4393c; font-size: 0.78rem; margin: 0 0 0.4rem; text-align: center; }
.ok { color: #16a34a; font-size: 0.78rem; margin: 0 0 0.4rem; text-align: center; }
</style>
