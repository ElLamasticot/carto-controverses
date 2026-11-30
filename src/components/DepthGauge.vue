<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { dive, onDive, scrollToId, formatMeters } from '../composables/useDepth'
import { sections, MAX_DEPTH } from '../data/content'

const ticks = [0, 1000, 2000, 3000, 4000, 5000]
const pct = (d) => (d / MAX_DEPTH) * 100

// Mise à jour directe du DOM à chaque image : uniquement des transform
// (pas de top/height, qui forceraient un recalcul de mise en page).
const track = ref(null)
const fill = ref(null)
const marker = ref(null)
const meters = ref(null)
let trackH = 0
let lastText = ''
let off
let ro

function paint({ depth }) {
  const t = depth / MAX_DEPTH
  fill.value.style.transform = `scaleY(${t})`
  marker.value.style.transform = `translate3d(-50%, calc(${(t * trackH).toFixed(1)}px - 50%), 0)`
  const text = formatMeters(depth)
  if (text !== lastText) {
    meters.value.textContent = text
    lastText = text
  }
}

onMounted(() => {
  ro = new ResizeObserver(([e]) => {
    trackH = e.contentRect.height
  })
  ro.observe(track.value)
  trackH = track.value.offsetHeight
  off = onDive(paint)
})
onBeforeUnmount(() => {
  off?.()
  ro?.disconnect()
})
</script>

<template>
  <aside class="gauge" aria-label="Profondeur de plongée">
    <div class="gauge-readout">
      <span class="gauge-m"><span ref="meters">0</span><small> m</small></span>
      <Transition name="swap" mode="out-in">
        <span class="gauge-zone" :key="dive.zone">{{ dive.zone.replace('Zone ', '') }}</span>
      </Transition>
    </div>
    <div class="gauge-track" ref="track">
      <div class="gauge-fill" ref="fill"></div>
      <span v-for="t in ticks" :key="t" class="gauge-tick" :style="{ top: pct(t) + '%' }">
        <i></i>{{ t === 0 ? '0' : t / 1000 + ' km' }}
      </span>
      <button
        v-for="s in sections"
        :key="s.id"
        class="gauge-stop"
        :class="{ 'is-active': dive.active === s.id }"
        :style="{ top: pct(s.depth) + '%' }"
        @click="scrollToId(s.id)"
      >
        <span class="gauge-label">{{ s.label }}</span>
        <span class="sr-only">Aller à {{ s.label }}</span>
      </button>
      <div class="gauge-marker" ref="marker"></div>
    </div>
  </aside>
</template>

<style scoped>
.gauge {
  position: fixed;
  right: 18px;
  top: 50%;
  transform: translateY(-46%);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 18px;
  pointer-events: none;
}
.gauge-readout {
  text-align: right;
  display: grid;
  gap: 2px;
}
.gauge-m {
  font-family: var(--serif);
  font-size: 1.55rem;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.gauge-m > span {
  /* le texte change à chaque image : on isole sa mise en page */
  display: inline-block;
  min-width: 3.6ch;
  text-align: right;
  contain: layout paint;
}
.gauge-m small {
  font-size: 0.85rem;
  color: var(--ink-mute);
}
.gauge-zone {
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
}
.gauge-track {
  position: relative;
  width: 2px;
  height: min(48vh, 420px);
  margin-right: 8px;
  background: var(--line-strong);
  border-radius: 2px;
}
.gauge-fill {
  position: absolute;
  inset: 0;
  transform: scaleY(0);
  transform-origin: top;
  will-change: transform;
  background: linear-gradient(var(--accent), rgba(95, 240, 216, 0.25));
  border-radius: 2px;
  box-shadow: 0 0 12px rgba(95, 240, 216, 0.5);
}
.gauge-tick {
  position: absolute;
  right: 12px;
  transform: translateY(-50%);
  font-size: 0.62rem;
  color: var(--ink-mute);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  gap: 6px;
}
.gauge-tick i {
  order: 2;
  width: 6px;
  height: 1px;
  background: var(--line-strong);
}
.gauge-stop {
  position: absolute;
  left: 50%;
  width: 22px;
  height: 22px;
  transform: translate(-50%, -50%);
  border: 0;
  background: none;
  pointer-events: auto;
  display: grid;
  place-items: center;
}
.gauge-stop::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #062033;
  border: 1.5px solid var(--line-strong);
  transition: transform 0.35s var(--ease), background 0.35s, border-color 0.35s;
}
.gauge-stop:hover::before,
.gauge-stop.is-active::before {
  background: var(--accent);
  border-color: var(--accent);
  transform: scale(1.35);
}
.gauge-label {
  position: absolute;
  right: 26px;
  top: 50%;
  transform: translate(8px, -50%);
  white-space: nowrap;
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(4, 20, 32, 0.9);
  border: 1px solid var(--line);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}
.gauge-stop:hover .gauge-label,
.gauge-stop:focus-visible .gauge-label {
  opacity: 1;
  transform: translate(0, -50%);
}
.gauge-marker {
  position: absolute;
  top: 0;
  left: 50%;
  width: 16px;
  height: 16px;
  transform: translate3d(-50%, -50%, 0);
  will-change: transform;
  border-radius: 50%;
  border: 2px solid var(--accent);
  box-shadow: 0 0 0 4px rgba(95, 240, 216, 0.15), var(--glow);
  background: rgba(2, 10, 18, 0.6);
}
.gauge-marker::after {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 1px solid var(--accent);
  animation: sonar 2.4s var(--ease) infinite;
}
@keyframes sonar {
  from {
    transform: scale(0.5);
    opacity: 0.9;
  }
  to {
    transform: scale(1.8);
    opacity: 0;
  }
}
@media (max-width: 1100px) {
  .gauge {
    display: none;
  }
}
</style>
