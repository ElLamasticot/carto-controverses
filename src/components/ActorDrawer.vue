<script setup>
import { computed, watch, ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { acteurs, dimensions, signs, relations, relationTypes } from '../data/acteurs'
import { enjeux } from '../data/content'
import { openActorId, openActor, closeActor } from '../composables/store'
import RichText from './RichText'
import Icon from './Icon.vue'

const actor = computed(() => acteurs.find((a) => a.id === openActorId.value) || null)
const idx = computed(() => acteurs.findIndex((a) => a.id === openActorId.value))
const enjeuOf = (id) => enjeux.find((e) => e.id === id)
const nameOf = (id) => acteurs.find((a) => a.id === id)?.short

const rels = computed(() => {
  if (!actor.value) return []
  return relations
    .filter((r) => r.a === actor.value.id || r.b === actor.value.id)
    .map((r) => ({ ...r, other: r.a === actor.value.id ? r.b : r.a }))
})

const panel = ref(null)
const closeBtn = ref(null)
let lastFocus = null

watch(openActorId, (id, prev) => {
  document.documentElement.classList.toggle('no-scroll', !!id)
  if (id && !prev) {
    lastFocus = document.activeElement
    nextTick(() => closeBtn.value?.focus())
  }
  if (id && prev && panel.value) panel.value.scrollTop = 0
  if (!id && lastFocus) lastFocus.focus?.()
})

function step(d) {
  const n = acteurs.length
  openActor(acteurs[(idx.value + d + n) % n].id)
}
function onKey(e) {
  if (!openActorId.value) return
  if (e.key === 'Escape') closeActor()
  if (e.key === 'ArrowRight' && !e.target.closest('input')) step(1)
  if (e.key === 'ArrowLeft' && !e.target.closest('input')) step(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="backdrop">
      <div v-if="actor" class="backdrop" @click="closeActor"></div>
    </Transition>
    <Transition name="drawer">
      <aside v-if="actor" class="drawer" role="dialog" aria-modal="true" :aria-label="'Fiche : ' + actor.name">
        <div class="drawer-scroll" ref="panel">
          <header class="d-head">
            <div class="d-head-top">
              <span class="d-kicker">{{ actor.fiche ? 'Fiche acteur · six dimensions' : 'Acteur secondaire · actions' }}</span>
              <button ref="closeBtn" class="icon-btn" @click="closeActor" aria-label="Fermer">
                <Icon name="close" :size="20" />
              </button>
            </div>
            <Transition name="swap" mode="out-in">
              <div :key="actor.id">
                <h2 class="d-name">{{ actor.name }}</h2>
                <p class="d-person">{{ actor.person }}</p>
                <div class="d-tags">
                  <span v-for="e in actor.enjeux" :key="e" class="d-tag" :style="{ '--c': enjeuOf(e).color }">
                    <span class="dot"></span>{{ enjeuOf(e).label }}
                  </span>
                </div>
                <div v-if="actor.sign" class="d-metrics">
                  <div class="metric">
                    <span class="metric-l">Perception</span>
                    <span class="metric-v">
                      <b class="sign" :class="signs[actor.sign].cls">{{ signs[actor.sign].symbol }}</b>
                      {{ signs[actor.sign].label }}<template v-if="actor.signNote">, {{ actor.signNote }}</template>
                    </span>
                  </div>
                  <div class="metric">
                    <span class="metric-l">Influence</span>
                    <span class="metric-v">
                      <span class="bars"><i v-for="n in 3" :key="n" :class="{ on: n <= actor.influence }" :style="{ '--n': n }"></i></span>
                      {{ actor.influenceLabel }}
                    </span>
                  </div>
                </div>
              </div>
            </Transition>
          </header>

          <Transition name="swap" mode="out-in">
            <div :key="actor.id" class="d-body">
              <section v-if="actor.fiche" class="d-section">
                <h3 class="d-h">Fiche en six dimensions</h3>
                <div class="hexes">
                  <article v-for="(d, i) in dimensions" :key="d.key" class="hex-card" :style="{ '--i': i }">
                    <span class="hex">
                      <svg viewBox="0 0 40 44" aria-hidden="true">
                        <path d="M20 1.5 37.5 11.5v21L20 42.5 2.5 32.5v-21z" />
                      </svg>
                      <Icon :name="d.icon" :size="17" />
                    </span>
                    <div>
                      <h4>{{ d.label }}</h4>
                      <RichText :text="actor.fiche[d.key]" />
                    </div>
                  </article>
                </div>
              </section>

              <section class="d-section">
                <h3 class="d-h">Actions concrètes et effets sur le dossier</h3>
                <RichText :text="actor.actions" class="d-actions" />
                <div class="d-sources">
                  <a v-for="s in actor.sources" :key="s.url" :href="s.url" target="_blank" rel="noopener" class="d-source">
                    {{ s.label }} <Icon name="external" :size="14" />
                  </a>
                </div>
              </section>

              <section v-if="rels.length" class="d-section">
                <h3 class="d-h">Alliances et conflits</h3>
                <ul class="d-rels">
                  <li v-for="r in rels" :key="r.a + r.b" :class="relationTypes[r.type].cls">
                    <span class="rel-type">{{ r.type === '±' ? '±' : r.type === '+' ? '+' : '−' }}</span>
                    <div>
                      <button class="rel-name" @click="openActor(r.other)">{{ nameOf(r.other) }}</button>
                      <span class="rel-label">{{ relationTypes[r.type].label }}</span>
                      <p>{{ r.text }}</p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
          </Transition>
        </div>

        <footer class="d-foot">
          <button class="btn" @click="step(-1)"><Icon name="chevron-left" :size="16" /> Précédent</button>
          <span class="d-count">{{ idx + 1 }} / {{ acteurs.length }}</span>
          <button class="btn" @click="step(1)">Suivant <Icon name="chevron-right" :size="16" /></button>
        </footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(1, 6, 12, 0.72);
}
.drawer {
  position: fixed;
  z-index: 100;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(640px, 100%);
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #06223a, #03111f 60%);
  border-left: 1px solid var(--line-strong);
  box-shadow: -30px 0 80px rgba(0, 0, 0, 0.5);
  will-change: transform;
}
.drawer-scroll {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 26px clamp(20px, 4vw, 40px) 30px;
}
.d-head-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.d-kicker {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
}
.icon-btn {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.04);
  transition: transform 0.4s var(--ease), border-color 0.3s;
}
.icon-btn:hover {
  transform: rotate(90deg);
  border-color: var(--accent);
}
.d-name {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
}
.d-person {
  color: var(--ink-mute);
  margin: 6px 0 14px;
}
.d-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.d-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
}
.d-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
}
.metric {
  display: grid;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--line);
}
.metric-l {
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-mute);
}
.metric-v {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.35;
}
.sign {
  flex: none;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid currentColor;
  font-style: normal;
}
.sign.pos {
  color: var(--pos);
}
.sign.neg {
  color: var(--neg);
}
.sign.neu {
  color: var(--neu);
}
.sign.pru {
  color: var(--pru);
}
.bars {
  flex: none;
  display: flex;
  gap: 3px;
}
.bars i {
  width: 14px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.12);
}
.bars i.on {
  background: var(--accent);
  animation: barIn 0.5s var(--ease) both;
  animation-delay: calc(0.2s + var(--n) * 0.12s);
}
@keyframes barIn {
  from {
    transform: scaleX(0);
  }
}

.d-section {
  margin-top: 34px;
}
.d-h {
  font-family: var(--sans);
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
  font-weight: 600;
  margin-bottom: 16px;
}
.hexes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.hex-card {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  padding: 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid var(--line);
  animation: hexIn 0.6s var(--ease) both;
  animation-delay: calc(0.1s + var(--i) * 0.06s);
}
@keyframes hexIn {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.97);
  }
}
.hex {
  position: relative;
  display: grid;
  place-items: center;
  width: 36px;
  height: 40px;
  color: var(--accent);
}
.hex svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.hex path {
  fill: rgba(95, 240, 216, 0.1);
  stroke: rgba(95, 240, 216, 0.6);
  stroke-width: 1.2;
}
.hex-card h4 {
  font-family: var(--sans);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 4px;
}
.hex-card :deep(p) {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
  line-height: 1.5;
}
.d-actions :deep(p),
.d-actions {
  color: var(--ink-soft);
}
.d-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.d-source {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  text-decoration: none;
  border: 1px solid var(--line-strong);
  color: var(--ink-soft);
  transition: border-color 0.3s, color 0.3s;
}
.d-source:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.d-rels {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.d-rels li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid var(--line);
  --c: var(--ally);
}
.d-rels li.conflict {
  --c: var(--conflict);
}
.d-rels li.mixed {
  --c: var(--mixed);
}
.rel-type {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-weight: 700;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 14%, transparent);
}
.rel-name {
  border: 0;
  background: none;
  padding: 0;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}
.rel-name:hover {
  color: var(--accent);
}
.rel-label {
  margin-left: 8px;
  font-size: 0.75rem;
  color: var(--c);
}
.d-rels p {
  margin: 4px 0 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.d-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px clamp(20px, 4vw, 40px);
  border-top: 1px solid var(--line);
  background: rgba(2, 12, 22, 0.8);
}
.d-foot .btn {
  padding: 9px 16px;
  font-size: 0.86rem;
}
.d-count {
  font-size: 0.82rem;
  color: var(--ink-mute);
  font-variant-numeric: tabular-nums;
}

.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 0.45s var(--ease);
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}
.drawer-enter-active {
  transition: transform 0.6s var(--ease);
}
.drawer-leave-active {
  transition: transform 0.4s var(--ease-in-out);
}
.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
}

@media (max-width: 560px) {
  .hexes,
  .d-metrics {
    grid-template-columns: 1fr;
  }
}
</style>
