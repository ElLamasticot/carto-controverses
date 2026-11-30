<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { getDive } from '../composables/useDepth'
import { MAX_DEPTH } from '../data/content'

// « Neige marine » : particules qui dérivent, avec parallaxe au scroll
// et quelques lueurs bioluminescentes dans les profondeurs.
//
// Optimisations :
//  - canvas en demi-résolution, agrandi par le GPU (les particules sont floues
//    par nature) : 4 fois moins de pixels à effacer et à envoyer à chaque image ;
//  - particules réparties en 3 couches → 3 appels de dessin par image ;
//  - lueurs pré-rendues une seule fois dans un sprite (pas de dégradé par image) ;
//  - boucle arrêtée quand l'onglet est caché ;
//  - cadence abaissée à 30 i/s si l'appareil peine.
const canvas = ref(null)
let ctx, w, h, raf
let layers = []
let glows = []
let sprites = {}
let lastScroll = 0
let running = true
let lastT = 0
let slowFrames = 0
let halfRate = false
let skip = false

const SCALE = 0.5
const LAYERS = [
  { r: 0.9, speed: 0.08, parallax: 0.2, alpha: 0.3 },
  { r: 1.4, speed: 0.16, parallax: 0.45, alpha: 0.45 },
  { r: 2.1, speed: 0.26, parallax: 0.75, alpha: 0.62 }
]

function makeSprite(rgb) {
  const s = document.createElement('canvas')
  const size = 64
  s.width = s.height = size
  const g = s.getContext('2d')
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, `rgba(${rgb},1)`)
  grad.addColorStop(0.25, `rgba(${rgb},0.35)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return s
}

function resize() {
  w = window.innerWidth
  h = window.innerHeight
  canvas.value.width = Math.ceil(w * SCALE)
  canvas.value.height = Math.ceil(h * SCALE)
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0)
  const total = Math.round(Math.min(110, (w * h) / 14000))
  layers = LAYERS.map((L, li) =>
    Array.from({ length: Math.round(total * [0.45, 0.35, 0.2][li]) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      phase: Math.random() * Math.PI * 2
    }))
  )
  glows = Array.from({ length: 8 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 14 + Math.random() * 20,
    phase: Math.random() * Math.PI * 2,
    speed: 0.004 + Math.random() * 0.01,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.2,
    sprite: Math.random() < 0.7 ? 'teal' : 'blue'
  }))
}

function frame(t) {
  if (!running) return
  raf = requestAnimationFrame(frame)

  // si l'appareil n'arrive pas à suivre, on passe à une image sur deux
  const dt = t - lastT
  lastT = t
  if (dt > 24 && dt < 200) slowFrames++
  else if (slowFrames > 0) slowFrames--
  if (!halfRate && slowFrames > 20) halfRate = true
  if (halfRate) {
    skip = !skip
    if (skip) return
  }

  const depthT = getDive().depth / MAX_DEPTH
  const scroll = window.scrollY
  const dScroll = scroll - lastScroll
  lastScroll = scroll
  ctx.clearRect(0, 0, w, h)

  const density = 0.35 + depthT * 0.35
  for (let li = 0; li < layers.length; li++) {
    const L = LAYERS[li]
    const ps = layers[li]
    const drift = -L.speed - dScroll * L.parallax
    ctx.beginPath()
    for (const p of ps) {
      p.phase += 0.01
      p.x += p.vx + Math.sin(p.phase) * 0.06
      p.y += drift
      if (p.y < -6) {
        p.y = h + 6
        p.x = Math.random() * w
      } else if (p.y > h + 6) {
        p.y = -6
        p.x = Math.random() * w
      }
      if (p.x < -6) p.x = w + 6
      else if (p.x > w + 6) p.x = -6
      ctx.moveTo(p.x + L.r, p.y)
      ctx.arc(p.x, p.y, L.r, 0, Math.PI * 2)
    }
    ctx.fillStyle = `rgba(220,245,248,${(L.alpha * density).toFixed(3)})`
    ctx.fill()
  }

  const glowStrength = Math.max(0, (depthT - 0.35) / 0.65)
  if (glowStrength > 0.01) {
    for (const g of glows) {
      g.phase += g.speed
      g.x += g.vx
      g.y += g.vy - dScroll * 0.3
      if (g.y < -40) g.y = h + 40
      else if (g.y > h + 40) g.y = -40
      if (g.x < -40) g.x = w + 40
      else if (g.x > w + 40) g.x = -40
      const a = glowStrength * ((Math.sin(g.phase) + 1) / 2) * 0.9
      if (a < 0.02) continue
      ctx.globalAlpha = a
      ctx.drawImage(sprites[g.sprite], g.x - g.r, g.y - g.r, g.r * 2, g.r * 2)
    }
    ctx.globalAlpha = 1
  }
}

function onVisibility() {
  running = !document.hidden
  cancelAnimationFrame(raf)
  if (running) {
    lastScroll = window.scrollY
    raf = requestAnimationFrame(frame)
  }
}

let resizeTimer
function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(resize, 150)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = canvas.value.getContext('2d', { alpha: true })
  sprites = { teal: makeSprite('95,240,216'), blue: makeSprite('143,211,255') }
  lastScroll = window.scrollY
  resize()
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  raf = requestAnimationFrame(frame)
})
onBeforeUnmount(() => {
  running = false
  cancelAnimationFrame(raf)
  clearTimeout(resizeTimer)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="snow" aria-hidden="true"></canvas>
</template>

<style scoped>
.snow {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}
</style>
