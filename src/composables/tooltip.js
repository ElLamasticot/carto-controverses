import { reactive } from 'vue'

// Info-bulle unique, partagée par tout le site.
export const tip = reactive({ show: false, x: 0, top: 0, bottom: 0, kicker: '', title: '', body: '' })

let hideTimer = null

export function showTip(el, data) {
  clearTimeout(hideTimer)
  const r = el.getBoundingClientRect()
  tip.x = r.left + r.width / 2
  tip.top = r.top
  tip.bottom = r.bottom
  tip.kicker = data.kicker || ''
  tip.title = data.title || ''
  tip.body = data.body || ''
  tip.show = true
}

export function hideTip(delay = 60) {
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => (tip.show = false), delay)
}
