<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { acteurs, relations, relationTypes, signs, alliancesSynthese } from '../../data/acteurs'
import { enjeux } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import Segmented from '../Segmented.vue'
import Icon from '../Icon.vue'
import { openActor } from '../../composables/store'

const CENTER = { x: 500, y: 360 }
const enjeuPos = {
  juridique: { x: 330, y: 235, r: 66 },
  scientifique: { x: 670, y: 235, r: 57 },
  economique: { x: 670, y: 485, r: 49 },
  politique: { x: 330, y: 485, r: 42 }
}
const actorPos = {
  aifm: { x: 110, y: 120 },
  parlementaires: { x: 300, y: 62 },
  'etat-fr': { x: 105, y: 255 },
  'gouv-pf': { x: 105, y: 400 },
  temaru: { x: 135, y: 560 },
  'assemblee-pf': { x: 320, y: 655 },
  'noaa-us': { x: 500, y: 92 },
  ong: { x: 700, y: 62 },
  scientifiques: { x: 890, y: 140 },
  adsm: { x: 895, y: 365 },
  aom: { x: 735, y: 660 },
  'iles-cook': { x: 900, y: 560 },
  kiribati: { x: 540, y: 660 }
}

const mode = ref('enjeux')
const modes = [
  { value: 'enjeux', label: 'Acteurs ↔ enjeux' },
  { value: 'relations', label: 'Alliances & conflits' }
]

const hoverActor = ref(null)
const pinned = ref(null)
const hoverRel = ref(null)
const focusId = computed(() => hoverActor.value || pinned.value)
const focusActor = computed(() => acteurs.find((a) => a.id === focusId.value) || null)

const nodes = computed(() =>
  acteurs.map((a) => ({
    ...a,
    ...actorPos[a.id],
    r: a.main ? 7 + (a.influence || 1) * 2.4 : 7
  }))
)

const actorLinks = computed(() =>
  nodes.value.flatMap((a) =>
    a.enjeux.map((e) => {
      const ep = enjeuPos[e]
      // on s'arrête au bord du cercle de l'enjeu
      const dx = a.x - ep.x
      const dy = a.y - ep.y
      const len = Math.hypot(dx, dy)
      return {
        id: a.id + '-' + e,
        actor: a.id,
        enjeu: e,
        x1: a.x,
        y1: a.y,
        x2: ep.x + (dx / len) * ep.r,
        y2: ep.y + (dy / len) * ep.r,
        color: enjeux.find((x) => x.id === e).color
      }
    })
  )
)

// courbures ajustées à la main pour éviter les nœuds (k > 0 : vers l'extérieur)
const bends = { 'aifm|noaa-us': -46, 'gouv-pf|adsm': 400, 'noaa-us|iles-cook': -45, 'gouv-pf|scientifiques': 120 }

function curve(p, q, key) {
  const mx = (p.x + q.x) / 2
  const my = (p.y + q.y) / 2
  const dx = q.x - p.x
  const dy = q.y - p.y
  const len = Math.hypot(dx, dy)
  let nx = -dy / len
  let ny = dx / len
  // on courbe vers l'extérieur, loin du centre
  const away = (mx + nx - CENTER.x) ** 2 + (my + ny - CENTER.y) ** 2 > (mx - nx - CENTER.x) ** 2 + (my - ny - CENTER.y) ** 2
  if (!away) {
    nx = -nx
    ny = -ny
  }
  const k = bends[key] ?? Math.min(160, len * 0.24)
  const cx = mx + nx * k
  const cy = my + ny * k
  return { d: `M${p.x} ${p.y} Q${cx} ${cy} ${q.x} ${q.y}`, lx: (p.x + 2 * cx + q.x) / 4, ly: (p.y + 2 * cy + q.y) / 4 }
}

const relEdges = computed(() =>
  relations.map((r, i) => {
    const c = curve(actorPos[r.a], actorPos[r.b], r.a + '|' + r.b)
    return { ...r, i, ...c, cls: relationTypes[r.type].cls }
  })
)

const isLit = (actorId) => !focusId.value || focusId.value === actorId
const relLit = (r) =>
  hoverRel.value != null ? hoverRel.value === r.i : !focusId.value || r.a === focusId.value || r.b === focusId.value
const nodeLit = (id) => {
  if (hoverRel.value != null) {
    const r = relations[hoverRel.value]
    return r.a === id || r.b === id
  }
  if (!focusId.value) return true
  if (focusId.value === id) return true
  if (mode.value === 'relations')
    return relations.some((r) => (r.a === focusId.value && r.b === id) || (r.b === focusId.value && r.a === id))
  return false
}
const enjeuLit = (e) => {
  if (!focusId.value) return true
  return acteurs.find((a) => a.id === focusId.value)?.enjeux.includes(e)
}

function clickNode(id) {
  pinned.value = pinned.value === id ? null : id
}

const focusRels = computed(() =>
  focusActor.value
    ? relations
        .filter((r) => r.a === focusActor.value.id || r.b === focusActor.value.id)
        .map((r) => ({ ...r, other: acteurs.find((a) => a.id === (r.a === focusActor.value.id ? r.b : r.a)) }))
    : []
)
const relShown = computed(() => (hoverRel.value != null ? relations[hoverRel.value] : null))
const nameOf = (id) => acteurs.find((a) => a.id === id)?.short
const enjeuLabel = (id) => enjeux.find((e) => e.id === id)?.label

// animation d'entrée
const stage = ref(null)
const shown = ref(false)
let io
onMounted(() => {
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        shown.value = true
        io.disconnect()
      }
    },
    { threshold: 0.25 }
  )
  io.observe(stage.value)
})
onBeforeUnmount(() => io?.disconnect())

const wrapLabel = (label) => {
  const words = label.split(' ')
  if (label.length <= 14 || words.length < 2) return [label]
  const half = Math.ceil(words.length / 2)
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')]
}
</script>

<template>
  <section id="carte" class="section">
    <div class="container">
      <SectionHead kicker="Infographie 2 · Carte enjeux-acteurs" title="Qui intervient où, avec qui, contre qui ?" depth="4 280 m">
        <p>
          Sur le modèle du cours : la controverse au centre, les quatre enjeux hiérarchisés autour (taille selon leur
          rang), chaque acteur relié aux arènes où il intervient. Basculez sur « Alliances & conflits » pour voir les
          rapports de force. Survolez ou cliquez un acteur.
        </p>
      </SectionHead>

      <div class="map-toolbar" v-reveal>
        <Segmented v-model="mode" :options="modes" label="Mode d’affichage" />
        <div class="map-legend">
          <template v-if="mode === 'enjeux'">
            <span v-for="e in enjeux" :key="e.id"><i class="lg-dot" :style="{ background: e.color }"></i>{{ e.rank }}. {{ e.label }}</span>
          </template>
          <template v-else>
            <span><i class="lg-line ally"></i>Alliance (+)</span>
            <span><i class="lg-line conflict"></i>Conflit (−)</span>
            <span><i class="lg-line mixed"></i>Alliance et conflit (±)</span>
          </template>
        </div>
      </div>

      <div class="map-layout">
        <div class="map card" ref="stage" :class="{ shown, ['mode-' + mode]: true }" v-reveal="{ from: 'scale' }">
          <p class="map-hint">Faites glisser la carte horizontalement →</p>
          <div class="map-scroll">
            <svg viewBox="0 0 1000 720" role="img" aria-label="Carte des acteurs, des enjeux et de leurs relations" @click.self="pinned = null">
              <defs>
                <radialGradient id="coreG">
                  <stop offset="0" stop-color="#5ff0d8" stop-opacity="0.35" />
                  <stop offset="1" stop-color="#5ff0d8" stop-opacity="0" />
                </radialGradient>
              </defs>

              <!-- anneaux décoratifs -->
              <circle :cx="CENTER.x" :cy="CENTER.y" r="200" class="ring" />
              <circle :cx="CENTER.x" :cy="CENTER.y" r="300" class="ring r2" />

              <!-- centre → enjeux -->
              <line
                v-for="(e, i) in enjeux"
                :key="'c' + e.id"
                :x1="CENTER.x"
                :y1="CENTER.y"
                :x2="enjeuPos[e.id].x"
                :y2="enjeuPos[e.id].y"
                class="core-link draw"
                :class="{ dim: !enjeuLit(e.id) }"
                :style="{ stroke: e.color, '--d': i * 80 + 'ms' }"
                pathLength="1"
              />

              <!-- acteurs → enjeux -->
              <g class="layer-links" :class="{ faded: mode === 'relations' }">
                <line
                  v-for="(l, i) in actorLinks"
                  :key="l.id"
                  :x1="l.x1"
                  :y1="l.y1"
                  :x2="l.x2"
                  :y2="l.y2"
                  class="a-link draw"
                  :class="{ dim: !isLit(l.actor), lit: focusId === l.actor }"
                  :style="{ stroke: l.color, '--d': 300 + i * 40 + 'ms' }"
                  pathLength="1"
                />
              </g>

              <!-- relations -->
              <g v-if="mode === 'relations'" :key="'rel'" class="layer-rels">
                <g
                  v-for="r in relEdges"
                  :key="r.i"
                  class="rel"
                  :class="[r.cls, { dim: !relLit(r) }]"
                  @mouseenter="hoverRel = r.i"
                  @mouseleave="hoverRel = null"
                >
                  <path :d="r.d" class="rel-hit" />
                  <path :d="r.d" class="rel-line" pathLength="1" :style="{ '--d': r.i * 90 + 'ms' }" />
                  <g class="rel-badge" :style="{ '--d': 400 + r.i * 90 + 'ms' }">
                    <circle :cx="r.lx" :cy="r.ly" r="11" />
                    <text :x="r.lx" :y="r.ly + 4.5" text-anchor="middle">{{ r.type === '-' ? '−' : r.type }}</text>
                  </g>
                </g>
              </g>

              <!-- noyau -->
              <circle :cx="CENTER.x" :cy="CENTER.y" r="110" fill="url(#coreG)" class="core-glow" />
              <g class="core pop" style="--d: 0ms">
                <circle :cx="CENTER.x" :cy="CENTER.y" r="62" />
                <text :x="CENTER.x" :y="CENTER.y - 6" text-anchor="middle" class="core-t1">Qui décide ?</text>
                <text :x="CENTER.x" :y="CENTER.y + 16" text-anchor="middle" class="core-t2">Grands fonds</text>
                <text :x="CENTER.x" :y="CENTER.y + 31" text-anchor="middle" class="core-t2">de Polynésie</text>
              </g>

              <!-- enjeux -->
              <g
                v-for="(e, i) in enjeux"
                :key="e.id"
                class="enjeu pop"
                :class="{ dim: !enjeuLit(e.id) }"
                :style="{ '--c': e.color, '--d': 150 + i * 90 + 'ms' }"
              >
                <circle :cx="enjeuPos[e.id].x" :cy="enjeuPos[e.id].y" :r="enjeuPos[e.id].r" />
                <text :x="enjeuPos[e.id].x" :y="enjeuPos[e.id].y - (wrapLabel(e.label).length > 1 ? 8 : -1)" text-anchor="middle" class="enjeu-rank">
                  {{ e.rank }}
                </text>
                <text
                  v-for="(line, j) in wrapLabel(e.label)"
                  :key="j"
                  :x="enjeuPos[e.id].x"
                  :y="enjeuPos[e.id].y + (wrapLabel(e.label).length > 1 ? 10 + j * 14 : 18)"
                  text-anchor="middle"
                  class="enjeu-label"
                >
                  {{ line }}
                </text>
              </g>

              <!-- acteurs -->
              <g
                v-for="(a, i) in nodes"
                :key="a.id"
                class="node pop"
                :class="[a.sign ? signs[a.sign].cls : 'sec', { dim: !nodeLit(a.id), focus: focusId === a.id, pinned: pinned === a.id }]"
                :style="{ '--d': 500 + i * 50 + 'ms' }"
                tabindex="0"
                role="button"
                :aria-label="a.name"
                @mouseenter="hoverActor = a.id"
                @mouseleave="hoverActor = null"
                @focus="hoverActor = a.id"
                @blur="hoverActor = null"
                @click="clickNode(a.id)"
                @keydown.enter="openActor(a.id)"
              >
                <circle :cx="a.x" :cy="a.y" :r="a.r + 10" class="node-halo" />
                <circle :cx="a.x" :cy="a.y" :r="a.r" class="node-dot" />
                <text :x="a.x" :y="a.y + a.r + 17" text-anchor="middle" class="node-label">{{ a.short }}</text>
              </g>
            </svg>
          </div>
        </div>

        <aside class="map-panel card" v-reveal="{ from: 'right', delay: 120 }">
          <Transition name="swap" mode="out-in">
            <div v-if="relShown" key="rel" class="panel-in">
              <span class="panel-kicker" :class="relationTypes[relShown.type].cls">{{ relationTypes[relShown.type].label }}</span>
              <h3>{{ nameOf(relShown.a) }} <span class="amp">&</span> {{ nameOf(relShown.b) }}</h3>
              <p>{{ relShown.text }}</p>
            </div>
            <div v-else-if="focusActor" :key="focusActor.id" class="panel-in">
              <span class="panel-kicker">{{ focusActor.person }}</span>
              <h3>{{ focusActor.name }}</h3>
              <div class="panel-row" v-if="focusActor.sign">
                <b class="sign" :class="signs[focusActor.sign].cls">{{ signs[focusActor.sign].symbol }}</b>
                <span>{{ signs[focusActor.sign].label }}<template v-if="focusActor.signNote">, {{ focusActor.signNote }}</template></span>
              </div>
              <div class="panel-row" v-if="focusActor.influenceLabel">
                <span class="bars"><i v-for="n in 3" :key="n" :class="{ on: n <= focusActor.influence }"></i></span>
                <span>Influence : {{ focusActor.influenceLabel }}</span>
              </div>
              <p class="panel-enjeux">
                Intervient sur :
                <strong v-for="(e, i) in focusActor.enjeux" :key="e">{{ enjeuLabel(e) }}<template v-if="i < focusActor.enjeux.length - 1"> · </template></strong>
              </p>
              <ul v-if="focusRels.length" class="panel-rels">
                <li v-for="r in focusRels" :key="r.a + r.b" :class="relationTypes[r.type].cls">
                  <span class="pr-type">{{ r.type === '-' ? '−' : r.type }}</span>
                  <span><strong>{{ r.other.short }}</strong> — {{ r.text }}</span>
                </li>
              </ul>
              <button class="btn btn-primary panel-btn" @click="openActor(focusActor.id)">
                Ouvrir la fiche complète <Icon name="arrow" :size="16" />
              </button>
            </div>
            <div v-else key="idle" class="panel-in idle">
              <span class="panel-kicker">Mode d’emploi</span>
              <h3>Explorez les rapports de force</h3>
              <ul class="howto">
                <li><b>Survolez</b> un acteur pour voir ses liens.</li>
                <li><b>Cliquez</b> pour le garder en évidence.</li>
                <li><b>Entrée</b> ou le bouton ouvre sa fiche complète.</li>
              </ul>
              <div class="size-legend">
                <span class="panel-kicker">Taille des acteurs = influence</span>
                <div class="sizes">
                  <span><i style="width: 14px; height: 14px"></i>Faible</span>
                  <span><i style="width: 19px; height: 19px"></i>Moyenne</span>
                  <span><i style="width: 24px; height: 24px"></i>Forte</span>
                </div>
                <span class="panel-kicker">Couleur = perception du projet</span>
                <div class="sizes colors">
                  <span v-for="(s, k) in signs" :key="k"><i :class="s.cls"></i>{{ s.label }}</span>
                  <span><i class="sec"></i>Secondaire</span>
                </div>
              </div>
            </div>
          </Transition>
        </aside>
      </div>

      <div class="synthese" v-reveal>
        <span class="eyebrow">4. Alliances et conflits</span>
        <RichText :text="alliancesSynthese" class="synthese-text" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.map-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.map-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 0.82rem;
  color: var(--ink-soft);
}
.map-legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.lg-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.lg-line {
  width: 22px;
  height: 3px;
  border-radius: 2px;
  background: var(--ally);
}
.lg-line.conflict {
  background: var(--conflict);
}
.lg-line.mixed {
  background: repeating-linear-gradient(90deg, var(--mixed) 0 5px, transparent 5px 8px);
}

.map-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 18px;
  align-items: stretch;
}
.map {
  padding: 8px;
  overflow: hidden;
  background: radial-gradient(80% 80% at 50% 50%, rgba(10, 50, 70, 0.5), rgba(3, 14, 24, 0.6));
}
.map-scroll {
  overflow-x: auto;
}
.map svg {
  width: 100%;
  min-width: 620px;
  height: auto;
}
.map-hint {
  display: none;
  margin: 6px 8px 0;
  font-size: 0.78rem;
  color: var(--ink-mute);
}
@media (max-width: 660px) {
  .map-hint {
    display: block;
  }
}
.ring {
  fill: none;
  stroke: rgba(190, 240, 245, 0.07);
  stroke-dasharray: 2 6;
}

/* entrée : traits qui se dessinent, nœuds qui apparaissent */
.draw {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.shown .draw {
  animation: draw 1.2s var(--ease) forwards;
  animation-delay: var(--d);
}
.pop {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
}
.shown .pop {
  animation: pop 0.8s var(--ease) forwards;
  animation-delay: var(--d);
}
@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes pop {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.core-link {
  stroke-width: 3;
  opacity: 0.5;
  transition: opacity 0.4s;
}
.a-link {
  stroke-width: 1.4;
  opacity: 0.45;
  transition: opacity 0.4s var(--ease), stroke-width 0.4s;
}
.a-link.lit {
  opacity: 1;
  stroke-width: 2.4;
}
.layer-links {
  transition: opacity 0.5s var(--ease);
}
.layer-links.faded {
  opacity: 0.12;
}
.dim {
  opacity: 0.12 !important;
}

.core circle {
  fill: #052235;
  stroke: var(--accent);
  stroke-width: 1.5;
}
.core-t1 {
  fill: var(--ink);
  font: 600 17px var(--serif);
}
.core-t2 {
  fill: var(--ink-mute);
  font: 11px var(--sans);
}
.enjeu circle {
  fill: color-mix(in srgb, var(--c) 16%, #041827);
  stroke: var(--c);
  stroke-width: 1.5;
}
.enjeu {
  transition: opacity 0.4s;
}
.enjeu-rank {
  fill: var(--c);
  font: 600 18px var(--serif);
}
.enjeu-label {
  fill: var(--ink);
  font: 600 11.5px var(--sans);
}

.node {
  cursor: pointer;
  outline: none;
  transition: opacity 0.4s var(--ease);
  --nc: var(--neu);
}
.node.pos {
  --nc: var(--pos);
}
.node.neg {
  --nc: var(--neg);
}
.node.pru {
  --nc: var(--pru);
}
.node.sec {
  --nc: rgba(234, 247, 248, 0.7);
}
.node-dot {
  fill: color-mix(in srgb, var(--nc) 35%, #041827);
  stroke: var(--nc);
  stroke-width: 2;
  transition: fill 0.3s;
}
.node.sec .node-dot {
  stroke-dasharray: 3 2.5;
  fill: #041827;
}
.node-halo {
  fill: var(--nc);
  opacity: 0;
  transition: opacity 0.35s var(--ease);
}
.node.focus .node-halo,
.node:focus-visible .node-halo {
  opacity: 0.18;
}
.node.pinned .node-dot {
  fill: var(--nc);
}
.node-label {
  fill: var(--ink);
  font: 500 12.5px var(--sans);
  paint-order: stroke;
  stroke: rgba(3, 16, 27, 0.9);
  stroke-width: 4px;
  stroke-linejoin: round;
  pointer-events: none;
}

.rel {
  cursor: help;
  transition: opacity 0.4s var(--ease);
  --rc: var(--ally);
}
.rel.conflict {
  --rc: var(--conflict);
}
.rel.mixed {
  --rc: var(--mixed);
}
.rel-hit {
  fill: none;
  stroke: transparent;
  stroke-width: 16;
}
.rel-line {
  fill: none;
  stroke: var(--rc);
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw 1s var(--ease) forwards;
  animation-delay: var(--d);
}
.rel.mixed .rel-line {
  animation: drawMixed 1s var(--ease) forwards;
  animation-delay: var(--d);
  stroke-dasharray: 0.02 0.012;
  stroke-dashoffset: 0;
  opacity: 0;
}
@keyframes drawMixed {
  to {
    opacity: 1;
  }
}
.rel-badge {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: pop 0.5s var(--ease) forwards;
  animation-delay: var(--d);
}
.rel-badge circle {
  fill: #041827;
  stroke: var(--rc);
  stroke-width: 1.5;
}
.rel-badge text {
  fill: var(--rc);
  font: 700 13px var(--sans);
}
.rel:hover .rel-line {
  stroke-width: 4.5;
}

.map-panel {
  padding: 24px;
  min-height: 360px;
}
.panel-kicker {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
  margin-bottom: 8px;
}
.panel-kicker.ally {
  color: var(--ally);
}
.panel-kicker.conflict {
  color: var(--conflict);
}
.panel-kicker.mixed {
  color: var(--mixed);
}
.map-panel h3 {
  font-size: 1.45rem;
  margin-bottom: 14px;
}
.amp {
  color: var(--ink-mute);
  font-style: italic;
}
.map-panel p {
  color: var(--ink-soft);
  font-size: 0.93rem;
}
.panel-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.sign {
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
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
  display: flex;
  gap: 3px;
}
.bars i {
  width: 12px;
  height: 5px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.12);
}
.bars i.on {
  background: var(--accent);
}
.panel-enjeux {
  margin-top: 12px;
}
.panel-enjeux strong {
  color: var(--ink);
  font-weight: 600;
}
.panel-rels {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
  display: grid;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--ink-soft);
}
.panel-rels li {
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 8px;
  --rc: var(--ally);
}
.panel-rels li.conflict {
  --rc: var(--conflict);
}
.panel-rels li.mixed {
  --rc: var(--mixed);
}
.pr-type {
  color: var(--rc);
  font-weight: 700;
  text-align: center;
}
.panel-btn {
  width: 100%;
  justify-content: center;
  font-size: 0.88rem;
}
.howto {
  padding-left: 18px;
  margin: 0 0 20px;
  color: var(--ink-soft);
  font-size: 0.92rem;
  display: grid;
  gap: 6px;
}
.size-legend {
  display: grid;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.sizes {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  font-size: 0.8rem;
  color: var(--ink-mute);
  margin-bottom: 8px;
}
.sizes span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sizes i {
  display: inline-block;
  border-radius: 50%;
  border: 2px solid var(--neu);
}
.colors i {
  width: 12px;
  height: 12px;
}
.colors i.pos {
  border-color: var(--pos);
}
.colors i.neg {
  border-color: var(--neg);
}
.colors i.neu {
  border-color: var(--neu);
}
.colors i.pru {
  border-color: var(--pru);
}
.colors i.sec {
  border: 2px dashed rgba(234, 247, 248, 0.7);
}

.synthese {
  margin-top: 40px;
  max-width: 80ch;
}
.synthese-text {
  margin-top: 14px;
  font-size: 1.08rem;
  color: var(--ink-soft);
}

@media (min-width: 1001px) {
  /* le panneau prend la hauteur de la carte sans la pousser */
  .map-panel {
    contain: size;
    overflow-y: auto;
  }
}
@media (max-width: 1000px) {
  .map-layout {
    grid-template-columns: 1fr;
  }
  .map-panel {
    min-height: 0;
  }
}
</style>
