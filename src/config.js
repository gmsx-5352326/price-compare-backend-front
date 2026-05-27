/**
 * 开发环境：在 vue.config.js 里配置了 /api 代理到 Flask，此处留空即可走同源 /api。
 * 生产环境：构建前设置环境变量，例如 VUE_APP_API_BASE=https://your-api.com
 */
export const API_BASE = process.env.VUE_APP_API_BASE || ''
