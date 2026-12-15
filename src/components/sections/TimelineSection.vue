<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { timeline, eras } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import Icon from '../Icon.vue'

const idx = ref(timeline.findIndex((e) => e.trigger))
const current = computed(() => timeline[idx.value])
const direction = ref('next')
const track = ref(null)
const items = ref([])

function select(i, scroll = true) {
  if (i < 0 || i >= timeline.length) return
  direction.value = i > idx.value ? 'next' : 'prev'
  idx.value = i
  if (scroll) nextTick(center)
}
function center() {
  const el = items.value[idx.value]
  const t = track.value
  if (!el || !t) return
  const left = el.offsetLeft - t.clientWidth / 2 + el.offsetWidth / 2
  t.scrollTo({ left, behavior: 'smooth' })
}
function onKey(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    select(idx.value + 1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    select(idx.value - 1)
  }
}
function jumpEra(id) {
  select(timeline.findIndex((e) => e.era === id))
}
const eraOf = (id) => eras.find((e) => e.id === id)

// glisser pour faire défiler (souris)
let dragging = false
let startX = 0
let startLeft = 0
let moved = false
function down(e) {
  if (e.pointerType !== 'mouse') return
  dragging = true
  moved = false
  startX = e.clientX
  startLeft = track.value.scrollLeft
}
function move(e) {
  if (!dragging) return
  const dx = e.clientX - startX
  if (Math.abs(dx) > 4) moved = true
  track.value.scrollLeft = startLeft - dx
}
function up() {
  dragging = false
}
function clickItem(i) {
  if (moved) return
  select(i)
}

// remplissage de la ligne jusqu'à l'événement actif
const fill = ref(0)
function measureFill() {
  const el = items.value[idx.value]
  const list = el?.parentElement
  if (el && list) fill.value = (el.offsetLeft + 23) / list.scrollWidth
}
watch(idx, () => nextTick(measureFill))
onMounted(() => {
  measureFill()
  document.fonts?.ready.then(measureFill)
  setTimeout(center, 600)
})
</script>

<template>
  <section id="chronologie" class="section">
    <div class="container">
      <SectionHead kicker="Infographie 1 · Frise chronologique" title="47 ans, de la première trace au vœu polynésien" depth="1 500 m">
        <p>
          Quarante-sept ans séparent le premier raclage du fond et la controverse actuelle. Cliquez sur une date,
          utilisez les flèches du clavier ou faites glisser la frise.
        </p>
      </SectionHead>

      <div class="eras" v-reveal>
        <button
          v-for="e in eras"
          :key="e.id"
          class="chip"
          :class="{ 'is-active': current.era === e.id }"
          @click="jumpEra(e.id)"
        >
          <span class="dot" :style="{ color: e.color }"></span>{{ e.label }}
        </button>
      </div>
    </div>

    <div class="tl-wrap" v-reveal="120">
      <div
        ref="track"
        class="tl-track"
        tabindex="0"
        aria-label="Frise chronologique"
        @keydown="onKey"
        @pointerdown="down"
        @pointermove="move"
        @pointerup="up"
        @pointerleave="up"
      >
        <ol class="tl-list" :style="{ '--fill': fill }">
          <li
            v-for="(e, i) in timeline"
            :key="i"
            :ref="(el) => (items[i] = el)"
            class="tl-item"
            :class="{ 'is-active': i === idx, 'is-past': i < idx, trigger: e.trigger, 'era-start': i === 0 || timeline[i - 1].era !== e.era }"
            :style="{ '--c': eraOf(e.era).color }"
          >
            <span v-if="i === 0 || timeline[i - 1].era !== e.era" class="tl-era">{{ eraOf(e.era).label }}</span>
            <button class="tl-btn" @click="clickItem(i)" :aria-current="i === idx">
              <span class="tl-date">{{ e.date }}</span>
              <span class="tl-node"><i></i></span>
              <span class="tl-title">{{ e.title }}</span>
            </button>
          </li>
        </ol>
      </div>
    </div>

    <div class="container">
      <div class="tl-detail">
        <button class="tl-nav" @click="select(idx - 1)" :disabled="idx === 0" aria-label="Événement précédent">
          <Icon name="chevron-left" :size="20" />
        </button>
        <div class="tl-card card" :class="{ trigger: current.trigger }">
          <Transition :name="'slide-' + direction" mode="out-in">
            <div :key="idx" class="tl-card-inner">
              <div class="tl-card-top">
                <span class="tl-card-date" :style="{ color: eraOf(current.era).color }">{{ current.date }}</span>
                <span v-if="current.trigger" class="tl-flag">Élément déclencheur</span>
                <span class="tl-count">{{ idx + 1 }} / {{ timeline.length }}</span>
              </div>
              <h3>{{ current.title }}</h3>
              <RichText :text="current.text" />
            </div>
          </Transition>
        </div>
        <button class="tl-nav" @click="select(idx + 1)" :disabled="idx === timeline.length - 1" aria-label="Événement suivant">
          <Icon name="chevron-right" :size="20" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.eras {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}
.tl-wrap {
  position: relative;
}
@media (min-width: 1101px) {
  .tl-wrap {
    margin-right: 150px;
  }
}
.tl-track {
  position: relative;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8vw, #000 calc(100% - 8vw), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8vw, #000 calc(100% - 8vw), transparent);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  cursor: grab;
  padding: 10px 0 6px;
  outline-offset: -4px;
}
.tl-track::-webkit-scrollbar {
  display: none;
}
.tl-track:active {
  cursor: grabbing;
}
.tl-list {
  position: relative;
  z-index: 1;
  display: flex;
  list-style: none;
  margin: 0;
  padding: 34px 40vw 10px;
  width: max-content;
}
.tl-item {
  position: relative;
  width: 168px;
  flex: none;
}
.tl-item.era-start {
  margin-left: 48px;
}
.tl-item.era-start:first-child {
  margin-left: 0;
}
.tl-era {
  position: absolute;
  top: -30px;
  left: 12px;
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c);
  font-weight: 600;
  white-space: nowrap;
}
.tl-era::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 4px;
  width: 1px;
  height: 120px;
  background: linear-gradient(var(--c), transparent);
  opacity: 0.4;
}
.tl-btn {
  display: grid;
  justify-items: start;
  gap: 10px;
  width: 100%;
  padding: 6px 12px 12px;
  border: 0;
  background: none;
  text-align: left;
  user-select: none;
}
.tl-date {
  height: 28px;
  line-height: 28px;
  font-family: var(--serif);
  font-size: 1.05rem;
  color: var(--ink-soft);
  white-space: nowrap;
  transition: color 0.4s var(--ease), transform 0.4s var(--ease);
}
.tl-node {
  position: relative;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
}
.tl-node i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #04131f;
  border: 2px solid var(--c);
  transition: transform 0.45s var(--ease), background 0.45s, box-shadow 0.45s;
}
.tl-item.is-past .tl-node i {
  background: var(--c);
}
.tl-item.is-active .tl-node i {
  background: var(--c);
  transform: scale(1.6);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--c) 22%, transparent), 0 0 20px var(--c);
}
.tl-item.trigger .tl-node::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid var(--neg);
  animation: ping 2.4s var(--ease) infinite;
}
.tl-title {
  font-size: 0.86rem;
  color: var(--ink-mute);
  line-height: 1.35;
  transition: color 0.4s;
}
.tl-btn:hover .tl-title,
.tl-item.is-active .tl-title {
  color: var(--ink);
}
.tl-item.is-active .tl-date {
  color: var(--c);
  transform: translateY(-2px);
}
.tl-list::before,
.tl-list::after {
  content: '';
  position: absolute;
  z-index: -1;
  top: 88px;
  left: 0;
  height: 2px;
  border-radius: 2px;
}
.tl-list::before {
  right: 0;
  background: var(--line-strong);
}
.tl-list::after {
  right: 0;
  transform: scaleX(var(--fill));
  transform-origin: left;
  background: linear-gradient(90deg, transparent, var(--c-sci) 30vw, var(--c-jur), var(--c-eco));
  box-shadow: 0 0 12px rgba(95, 240, 216, 0.35);
  transition: transform 0.7s var(--ease);
}

.tl-detail {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 16px;
  align-items: center;
  margin-top: 26px;
}
.tl-nav {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.04);
  transition: border-color 0.3s, background 0.3s, transform 0.3s var(--ease), opacity 0.3s;
}
.tl-nav:hover:not(:disabled) {
  border-color: var(--accent);
  background: rgba(95, 240, 216, 0.1);
  transform: scale(1.06);
}
.tl-nav:disabled {
  opacity: 0.3;
  cursor: default;
}
.tl-card {
  padding: 28px 32px;
  min-height: 190px;
  overflow: hidden;
  transition: border-color 0.5s var(--ease);
}
.tl-card.trigger {
  border-color: rgba(255, 138, 154, 0.45);
}
.tl-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.tl-card-date {
  font-weight: 600;
  letter-spacing: 0.04em;
}
.tl-flag {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--neg);
  background: rgba(255, 125, 143, 0.14);
}
.tl-count {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--ink-mute);
  font-variant-numeric: tabular-nums;
}
.tl-card h3 {
  font-size: clamp(1.4rem, 2.4vw, 1.9rem);
  margin-bottom: 10px;
}
.tl-card :deep(p) {
  margin: 0;
  color: var(--ink-soft);
  max-width: 72ch;
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: opacity 0.35s var(--ease), transform 0.45s var(--ease);
}
.slide-next-enter-from,
.slide-prev-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
.slide-next-leave-to,
.slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-40px);
}

@keyframes ping {
  from {
    transform: scale(0.7);
    opacity: 0.9;
  }
  to {
    transform: scale(1.8);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .tl-detail {
    grid-template-columns: 1fr 1fr;
  }
  .tl-card {
    grid-column: 1 / -1;
    grid-row: 1;
    padding: 22px;
  }
  .tl-nav {
    justify-self: center;
  }
}
</style>
