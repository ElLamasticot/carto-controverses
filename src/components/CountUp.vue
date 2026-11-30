<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Compteur animé quand il entre à l'écran.
// Le texte est écrit directement dans le DOM (pas de re-rendu Vue à chaque image).
const props = defineProps({
  to: { type: Number, required: true },
  duration: { type: Number, default: 1800 },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  decimals: { type: Number, default: 0 }
})

const root = ref(null)
const out = ref(null)
let io = null
let raf = 0

const fmt = (v) =>
  props.prefix +
  v
    .toLocaleString('fr-FR', { minimumFractionDigits: props.decimals, maximumFractionDigits: props.decimals })
    .replace(/ /g, ' ') +
  props.suffix

function run() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    out.value.textContent = fmt(props.to)
    return
  }
  const t0 = performance.now()
  let last = ''
  const step = (t) => {
    const p = Math.min(1, (t - t0) / props.duration)
    const text = fmt(props.to * (1 - Math.pow(1 - p, 4)))
    if (text !== last) {
      out.value.textContent = text
      last = text
    }
    if (p < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}

onMounted(() => {
  out.value.textContent = fmt(0)
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        run()
        io.disconnect()
      }
    },
    { threshold: 0.5 }
  )
  io.observe(root.value)
})
onBeforeUnmount(() => {
  io?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<template>
  <span ref="root" class="countup" :aria-label="fmt(to)">
    <span ref="out" aria-hidden="true"></span>
  </span>
</template>

<style scoped>
.countup {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
