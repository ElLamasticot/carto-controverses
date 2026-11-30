// v-reveal : fait apparaître un élément quand il entre dans l'écran.
// Usage : v-reveal, v-reveal="120" (délai en ms) ou v-reveal="{ delay: 120, from: 'left' }"
let io = null

function observer() {
  if (io || typeof window === 'undefined') return io
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.__revealed = true
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  )
  return io
}

function apply(el, value) {
  const v = typeof value === 'number' ? { delay: value } : value || {}
  if (v.delay != null) el.style.setProperty('--reveal-delay', `${v.delay}ms`)
  if (v.from) el.dataset.reveal = v.from
}

export default {
  mounted(el, binding) {
    el.classList.add('reveal')
    apply(el, binding.value)
    observer()?.observe(el)
  },
  updated(el, binding) {
    // Vue peut réécrire `class` lors d'un re-rendu : on restaure l'état.
    if (!el.classList.contains('reveal')) el.classList.add('reveal')
    if (el.__revealed && !el.classList.contains('is-in')) el.classList.add('is-in')
    apply(el, binding.value)
  },
  unmounted(el) {
    io?.unobserve(el)
  }
}
