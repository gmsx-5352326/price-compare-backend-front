import { API_BASE } from '../config'

/**
 * 调用后端京东搜索（DrissionPage 浏览器直搜模式）
 * @param {string} keyword
 * @param {number} [page=1]
 * @param {number} [pages=3] - 翻页数
 * @returns {Promise<object>}
 */
export function fetchJdSearch(keyword, page = 1, pages = 3) {
  const q = new URLSearchParams({ keyword: keyword.trim(), page: String(page), pages: String(pages) })
  const url = `${API_BASE}/api/jd/search-drission?${q.toString()}`
  return fetch(url, { method: 'GET', headers: { Accept: 'application/json' } }).then(async (res) => {
    const data = await res.json().catch(() => ({}))
    return { ok: res.ok, status: res.status, data }
  })
}

/**
 * 调用后端京东 PC 端爬虫（复用已打开 Chrome，不关闭浏览器）
 * @param {string} keyword
 * @param {number} [pages=10] - 翻页数
 * @returns {Promise<object>}
 */
export function fetchJdPcSearch(keyword, pages = 10) {
  const q = new URLSearchParams({ keyword: keyword.trim(), pages: String(pages) })
  const url = `${API_BASE}/api/jd/pc/search?${q.toString()}`
  return fetch(url, { method: 'GET', headers: { Accept: 'application/json' } }).then(async (res) => {
    const data = await res.json().catch(() => ({}))
    return { ok: res.ok, status: res.status, data }
  })
}
