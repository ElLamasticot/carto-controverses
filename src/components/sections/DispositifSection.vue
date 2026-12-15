<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { dispositif } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import CountUp from '../CountUp.vue'
import Segmented from '../Segmented.vue'
import Icon from '../Icon.vue'
import GeoMap from '../GeoMap.vue'
import { scrollToId } from '../../composables/useDepth'

const ressource = ref('nodules')
const current = computed(() => dispositif.ressources.find((r) => r.id === ressource.value))
const resOptions = dispositif.ressources.map((r) => ({ value: r.id, label: r.name.split(' ')[0] }))

// Schéma interactif : parcours automatique tant que l'utilisateur n'a pas interagi
const part = ref('navire')
const parts = dispositif.techno.parts
const currentPart = computed(() => parts.find((p) => p.id === part.value))
const diagram = ref(null)
let timer = null
let io = null
let touched = false

function select(id) {
  touched = true
  stopAuto()
  part.value = id
}
function startAuto() {
  if (touched || timer) return
  timer = setInterval(() => {
    const i = parts.findIndex((p) => p.id === part.value)
    part.value = parts[(i + 1) % parts.length].id
  }, 3800)
}
function stopAuto() {
  clearInterval(timer)
  timer = null
}
onMounted(() => {
  io = new IntersectionObserver(([e]) => (e.isIntersecting ? startAuto() : stopAuto()), { threshold: 0.4 })
  io.observe(diagram.value)
})
onBeforeUnmount(() => {
  stopAuto()
  io?.disconnect()
})

// nodules posés sur le fond (positions fixes pour un rendu stable)
const seabedNodules = [
  [40, 478, 6], [72, 482, 4], [98, 476, 5], [130, 484, 7], [160, 479, 4], [188, 486, 5],
  [420, 481, 6], [446, 477, 4], [478, 485, 7], [505, 479, 5], [534, 484, 4], [560, 478, 6], [585, 483, 4]
]
const risingNodules = [0, 1, 2, 3, 4, 5]
</script>

<template>
  <section id="dispositif" class="section">
    <div class="container">
      <SectionHead num="I" kicker="Zone mésopélagique · 200 – 1 000 m" title="Ramasser des métaux à 5 000 m : le dispositif et son histoire" depth="700 m">
        <p>
          Le mot « sociotechnique » impose de décrire la technologie elle-même : avant d’être un débat politique, la
          controverse porte sur des ressources, une machine et ses effets sur le fond de l’océan.
        </p>
      </SectionHead>

      <!-- 1. Ressources -->
      <div class="block">
        <h3 class="sub-title" v-reveal>1. Ce qui est convoité : des métaux pour batteries posés sur le fond</h3>
        <div class="res-grid">
          <div class="res-panel card" v-reveal>
            <Segmented v-model="ressource" :options="resOptions" label="Types de ressources" />
            <Transition name="swap" mode="out-in">
              <div :key="current.id" class="res-detail">
                <h4>{{ current.name }}</h4>
                <p class="res-where">{{ current.where }}</p>
                <RichText :text="current.text" class="res-text" />
                <div v-if="current.metals.length" class="metals">
                  <span v-for="(m, i) in current.metals" :key="m" class="metal" :style="{ '--i': i }">{{ m }}</span>
                </div>
              </div>
            </Transition>
          </div>
          <article class="lieu card why" v-reveal="{ from: 'right', delay: 120 }">
            <span class="lieu-pin"><Icon name="spark" :size="20" /></span>
            <div>
              <h4>{{ dispositif.pourquoi.titre }}</h4>
              <RichText :text="dispositif.pourquoi.texte" class="lieu-text" />
            </div>
          </article>
        </div>
      </div>

      <!-- 2. Carte -->
      <div class="sub block">
        <h3 class="sub-title" v-reveal>2. Où ? Une poche de haute mer coincée entre trois ZEE</h3>
        <RichText :text="dispositif.carteIntro" class="prose techno-intro" v-reveal />
        <GeoMap v-reveal />
      </div>

      <!-- 2. Technologie -->
      <div class="sub block">
        <h3 class="sub-title" v-reveal>3. Racler, pomper, trier : la chaîne de collecte</h3>
        <RichText :text="dispositif.techno.intro" class="prose techno-intro" v-reveal />
        <div class="techno" ref="diagram">
          <div class="diagram card" v-reveal="{ from: 'scale' }">
            <svg viewBox="0 0 600 520" role="img" aria-label="Schéma du système de collecte des nodules">
              <defs>
                <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#1a8aa5" />
                  <stop offset="0.25" stop-color="#0b4e6b" />
                  <stop offset="0.7" stop-color="#05213a" />
                  <stop offset="1" stop-color="#020a14" />
                </linearGradient>
                <radialGradient id="plumeG">
                  <stop offset="0" stop-color="#c8b48a" stop-opacity="0.55" />
                  <stop offset="1" stop-color="#c8b48a" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="noduleG" cx="35%" cy="30%">
                  <stop offset="0" stop-color="#7a6a55" />
                  <stop offset="1" stop-color="#2a2118" />
                </radialGradient>
                <radialGradient id="lampG">
                  <stop offset="0" stop-color="#fffbe0" />
                  <stop offset="0.35" stop-color="#fffbe0" stop-opacity="0.6" />
                  <stop offset="1" stop-color="#fffbe0" stop-opacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="600" height="520" rx="18" fill="url(#water)" />
              <!-- échelle de profondeur -->
              <g class="scale">
                <text x="16" y="84">0 m</text>
                <text x="16" y="200">1 000 m</text>
                <text x="16" y="300">2 000 m</text>
                <text x="16" y="400">3 000 m</text>
                <text x="16" y="462">4 280 m</text>
                <line v-for="y in [80, 196, 296, 396]" :key="y" x1="70" x2="82" :y1="y" :y2="y" />
              </g>
              <!-- surface -->
              <path class="surface" d="M0 78 Q 75 70 150 78 T 300 78 T 450 78 T 600 78" />

              <!-- rejets en surface -->
              <g class="part" :class="{ on: part === 'panache' }">
                <path class="discharge" d="M352 82 C 370 130, 390 170, 400 210" />
                <ellipse class="plume p-mid" cx="405" cy="225" rx="58" ry="26" fill="url(#plumeG)" />
              </g>

              <!-- colonne montante -->
              <g class="part" :class="{ on: part === 'colonne' }" @click="select('colonne')">
                <rect x="294" y="78" width="12" height="352" rx="6" class="riser" />
                <circle v-for="n in risingNodules" :key="n" cx="300" cy="420" r="3.4" class="rise" :style="{ '--n': n }" />
              </g>

              <!-- navire -->
              <g class="part ship-g" :class="{ on: part === 'navire' }" @click="select('navire')">
                <g class="ship">
                  <path d="M228 66 H372 L356 86 H244 Z" class="hull" />
                  <rect x="262" y="46" width="44" height="20" rx="2" class="deck" />
                  <rect x="314" y="54" width="30" height="12" rx="2" class="deck" />
                  <path d="M284 46 V28 M284 28 L300 40" class="mast" />
                </g>
              </g>

              <!-- fond marin -->
              <path class="seabed" d="M0 474 Q 100 462 200 472 T 400 470 T 600 468 V520 H0 Z" />
              <path class="track" d="M214 476 H404" />
              <ellipse
                v-for="(nd, i) in seabedNodules"
                :key="i"
                :cx="nd[0]"
                :cy="nd[1]"
                :rx="nd[2]"
                :ry="nd[2] * 0.7"
                fill="url(#noduleG)"
              />

              <!-- panache de sédiments au fond -->
              <g class="part" :class="{ on: part === 'panache' }" @click="select('panache')">
                <ellipse class="plume p1" cx="380" cy="452" rx="80" ry="30" fill="url(#plumeG)" />
                <ellipse class="plume p2" cx="420" cy="440" rx="64" ry="26" fill="url(#plumeG)" />
              </g>

              <!-- collecteur -->
              <g class="part" :class="{ on: part === 'collecteur' }" @click="select('collecteur')">
                <path d="M300 430 C 300 444, 290 446, 284 450" class="hose" />
                <g class="collector">
                  <rect x="236" y="446" width="104" height="24" rx="6" class="body" />
                  <rect x="246" y="438" width="50" height="10" rx="3" class="body light" />
                  <rect x="232" y="466" width="112" height="9" rx="4.5" class="tracks" />
                  <circle cx="330" cy="455" r="9" fill="url(#lampG)" />
                </g>
              </g>

              <!-- repères numérotés -->
              <g
                v-for="p in [
                  { id: 'navire', x: 395, y: 40 },
                  { id: 'colonne', x: 330, y: 250 },
                  { id: 'collecteur', x: 208, y: 430 },
                  { id: 'panache', x: 470, y: 410 }
                ]"
                :key="p.id"
                class="hotspot"
                :class="{ on: part === p.id }"
                tabindex="0"
                role="button"
                :aria-label="parts.find((x) => x.id === p.id).name"
                @click="select(p.id)"
                @keydown.enter="select(p.id)"
              >
                <circle :cx="p.x" :cy="p.y" r="15" class="hs-ring" />
                <circle :cx="p.x" :cy="p.y" r="11" class="hs-dot" />
                <text :x="p.x" :y="p.y + 4" text-anchor="middle">{{ parts.find((x) => x.id === p.id).n }}</text>
              </g>
            </svg>
          </div>

          <div class="parts">
            <button
              v-for="(p, i) in parts"
              :key="p.id"
              class="part-btn"
              :class="{ 'is-active': part === p.id }"
              @click="select(p.id)"
              @mouseenter="select(p.id)"
              v-reveal="{ from: 'right', delay: i * 90 }"
            >
              <span class="part-n">{{ p.n }}</span>
              <span>
                <strong>{{ p.name }}</strong>
                <span class="part-text">{{ p.text }}</span>
              </span>
            </button>
            <div class="essai card" v-reveal="300">
              <span class="essai-label">Essai industriel · 2022</span>
              <RichText :text="dispositif.techno.essai" />
            </div>
          </div>
        </div>

        <div class="figures">
          <div v-for="(f, i) in dispositif.chiffres" :key="f.label" class="figure" v-reveal="i * 80">
            <span class="figure-v">
              <CountUp :to="f.value" :prefix="f.prefix || ''" :suffix="f.suffix || ''" />
            </span>
            <span class="figure-l">{{ f.label }}</span>
            <span class="figure-c">{{ f.cite }}</span>
          </div>
        </div>
      </div>

      <!-- 3. Histoire -->
      <div class="sub block">
        <div class="hist-head">
          <h3 class="sub-title" v-reveal>4. De 1979 à 2026 : du premier sillon à la demande américaine</h3>
          <button class="btn" @click="scrollToId('chronologie')" v-reveal>
            Voir la frise détaillée <Icon name="arrow" :size="16" />
          </button>
        </div>
        <ol class="histoire">
          <li v-for="(h, i) in dispositif.histoire" :key="h.id" class="hist card" v-reveal="i * 140">
            <span class="hist-period">{{ h.period }}</span>
            <h4>{{ h.title }}</h4>
            <RichText :text="h.text" />
          </li>
        </ol>
      </div>

      <!-- 4. Élément déclencheur -->
      <div class="sub trigger card" v-reveal="{ from: 'scale' }">
        <div class="trigger-icon" aria-hidden="true">
          <span></span><span></span><span></span>
          <Icon name="spark" :size="26" />
        </div>
        <div>
          <span class="eyebrow">5. L’élément déclencheur</span>
          <h3 class="trigger-title">Une demande américaine, instruite sans passer par l’AIFM</h3>
          <div class="prose">
            <RichText v-for="(p, i) in dispositif.declencheur" :key="i" :text="p" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.res-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 20px;
}
.res-grid > *,
.techno > * {
  min-width: 0;
}
.res-panel {
  padding: 26px;
  min-height: 320px;
}
.res-panel .segmented {
  margin-bottom: 26px;
  max-width: 100%;
  overflow-x: auto;
}
.res-detail h4 {
  font-size: 1.7rem;
  margin-bottom: 6px;
}
.res-where {
  color: var(--accent);
  font-size: 0.95rem;
  margin-bottom: 14px;
}
.res-text {
  color: var(--ink-soft);
}
.metals {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.metal {
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  background: linear-gradient(135deg, rgba(249, 199, 132, 0.18), rgba(249, 199, 132, 0.04));
  border: 1px solid rgba(249, 199, 132, 0.35);
  color: var(--gold);
  animation: metalIn 0.6s var(--ease) both;
  animation-delay: calc(0.15s + var(--i) * 0.08s);
}
@keyframes metalIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.9);
  }
}
.why {
  align-self: start;
}
.lieu {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  padding: 22px 24px;
}
.lieu-pin {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(143, 211, 255, 0.12);
  color: var(--c-jur);
}
.lieu h4 {
  font-size: 1.25rem;
}
.lieu-where {
  font-size: 0.88rem;
  color: var(--ink-mute);
  margin: 2px 0 8px;
}
.lieu-text {
  margin: 0;
  color: var(--ink-soft);
  font-size: 0.95rem;
}

.techno-intro {
  margin-bottom: 28px;
}
.techno {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 24px;
  align-items: start;
}
.diagram {
  padding: 10px;
  overflow: hidden;
}
.diagram svg {
  width: 100%;
  height: auto;
  border-radius: 14px;
}
.scale text {
  fill: rgba(234, 247, 248, 0.45);
  font-size: 11px;
  font-family: var(--sans);
}
.scale line {
  stroke: rgba(234, 247, 248, 0.25);
}
.surface {
  fill: none;
  stroke: rgba(200, 250, 255, 0.6);
  stroke-width: 1.5;
}
.part {
  cursor: pointer;
  transition: opacity 0.5s var(--ease);
  opacity: 0.55;
}
.part.on {
  opacity: 1;
}
.ship {
  animation: bob 4.5s ease-in-out infinite;
  transform-origin: 300px 70px;
}
.hull {
  fill: #d9eef2;
}
.deck {
  fill: #9fc3cc;
}
.mast {
  stroke: #d9eef2;
  stroke-width: 2;
  fill: none;
}
.riser {
  fill: rgba(200, 235, 240, 0.25);
  stroke: rgba(200, 235, 240, 0.6);
  stroke-width: 1;
}
.rise {
  fill: #b59d7a;
  animation: rise 4.2s linear infinite;
  animation-delay: calc(var(--n) * -0.7s);
}
.hose {
  fill: none;
  stroke: rgba(200, 235, 240, 0.6);
  stroke-width: 5;
  stroke-linecap: round;
}
.collector .body {
  fill: #f2c46d;
}
.collector .body.light {
  fill: #ffd98f;
}
.collector .tracks {
  fill: #3b3326;
  stroke: #8a7a5c;
  stroke-dasharray: 4 3;
  animation: tracks 0.8s linear infinite;
}
.seabed {
  fill: #0d1a22;
  stroke: rgba(234, 247, 248, 0.12);
}
.track {
  stroke: rgba(200, 180, 140, 0.18);
  stroke-width: 10;
  stroke-linecap: round;
}
.discharge {
  fill: none;
  stroke: rgba(200, 180, 140, 0.6);
  stroke-width: 2;
  stroke-dasharray: 4 6;
  animation: flow 1.2s linear infinite;
}
.plume {
  transform-box: fill-box;
  transform-origin: center;
  animation: plume 5s ease-in-out infinite;
}
.plume.p2 {
  animation-delay: -2.5s;
}
.plume.p-mid {
  animation-delay: -1.2s;
}
.hotspot {
  cursor: pointer;
  outline: none;
}
.hs-ring {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.2;
  opacity: 0.35;
  transition: opacity 0.3s;
}
.hotspot.on .hs-ring {
  opacity: 0.9;
}
.hs-dot {
  fill: rgba(3, 20, 30, 0.85);
  stroke: var(--accent);
  stroke-width: 1.5;
  transition: fill 0.3s;
}
.hotspot text {
  fill: var(--ink);
  font: 600 12px var(--sans);
  pointer-events: none;
}
.hotspot.on .hs-dot,
.hotspot:hover .hs-dot,
.hotspot:focus-visible .hs-dot {
  fill: var(--accent);
}
.hotspot.on text,
.hotspot:hover text,
.hotspot:focus-visible text {
  fill: var(--accent-ink);
}

.parts {
  display: grid;
  gap: 10px;
}
.part-btn {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  text-align: left;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.025);
  transition: border-color 0.4s var(--ease), background 0.4s var(--ease), transform 0.4s var(--ease);
}
.part-btn strong {
  display: block;
  font-weight: 600;
  margin-bottom: 2px;
}
.part-text {
  display: block;
  font-size: 0.92rem;
  color: var(--ink-mute);
  transition: color 0.4s;
}
.part-btn.is-active {
  border-color: rgba(95, 240, 216, 0.6);
  background: rgba(95, 240, 216, 0.08);
  transform: translateX(-4px);
}
.part-btn.is-active .part-text {
  color: var(--ink-soft);
}
.part-n {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  font-size: 0.85rem;
  font-weight: 600;
  transition: background 0.4s, color 0.4s, border-color 0.4s;
}
.part-btn.is-active .part-n {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}
.essai {
  margin-top: 6px;
  padding: 18px 20px;
  border-color: rgba(249, 199, 132, 0.3);
}
.essai-label {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  margin-bottom: 6px;
}
.essai :deep(p) {
  margin: 0;
  font-size: 0.95rem;
  color: var(--ink-soft);
}

.figures {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  margin-top: 56px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--line);
}
.figure {
  display: grid;
  gap: 6px;
  align-content: start;
  padding: 28px 26px;
  background: rgba(4, 26, 42, 0.82);
}
.figure-v {
  font-family: var(--serif);
  font-size: clamp(1.8rem, 3.2vw, 2.6rem);
  line-height: 1.05;
  color: var(--ink);
}
.figure-l {
  color: var(--ink-soft);
  font-size: 0.95rem;
}
.figure-c {
  font-size: 0.76rem;
  color: var(--ink-mute);
}

.hist-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.hist-head .sub-title {
  margin: 0;
}
.histoire {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.histoire::before {
  content: '';
  position: absolute;
  left: 28px;
  right: 28px;
  top: 37px;
  height: 1px;
  background: linear-gradient(90deg, var(--c-sci), var(--c-jur), var(--c-eco));
  opacity: 0.6;
}
.hist {
  position: relative;
  padding: 24px 24px 22px;
}
.hist-period {
  position: relative;
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  background: #062033;
  border: 1px solid var(--line-strong);
  color: var(--accent);
  margin-bottom: 16px;
}
.hist h4 {
  font-size: 1.35rem;
  margin-bottom: 10px;
}
.hist :deep(p) {
  color: var(--ink-soft);
  font-size: 0.95rem;
  margin: 0;
}

.trigger {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 32px;
  padding: clamp(28px, 4vw, 48px);
  border-color: rgba(255, 138, 154, 0.35);
  background: linear-gradient(135deg, rgba(255, 125, 143, 0.1), rgba(4, 26, 42, 0.5) 60%);
}
.trigger-icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  color: var(--neg);
  background: rgba(255, 125, 143, 0.12);
}
.trigger-icon span {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid var(--neg);
  animation: ping 3s var(--ease) infinite;
}
.trigger-icon span:nth-child(2) {
  animation-delay: 1s;
}
.trigger-icon span:nth-child(3) {
  animation-delay: 2s;
}
.trigger .eyebrow {
  color: var(--neg);
}
.trigger-title {
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  margin: 14px 0 18px;
  max-width: 26ch;
}

@keyframes bob {
  50% {
    transform: translateY(3px) rotate(-1deg);
  }
}
@keyframes rise {
  from {
    transform: translateY(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  to {
    transform: translateY(-336px);
    opacity: 0;
  }
}
@keyframes tracks {
  to {
    stroke-dashoffset: -7;
  }
}
@keyframes flow {
  to {
    stroke-dashoffset: -20;
  }
}
@keyframes plume {
  0%,
  100% {
    transform: scale(0.85);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.15) translateX(10px);
    opacity: 1;
  }
}
@keyframes ping {
  from {
    transform: scale(0.8);
    opacity: 0.8;
  }
  to {
    transform: scale(1.6);
    opacity: 0;
  }
}

@media (max-width: 960px) {
  .res-grid,
  .techno {
    grid-template-columns: 1fr;
  }
  .figures {
    grid-template-columns: repeat(2, 1fr);
  }
  .histoire {
    grid-template-columns: 1fr;
  }
  .histoire::before {
    display: none;
  }
  .part-btn.is-active {
    transform: none;
  }
}
@media (max-width: 560px) {
  .figures {
    grid-template-columns: 1fr;
  }
  .trigger {
    grid-template-columns: 1fr;
  }
}
</style>
