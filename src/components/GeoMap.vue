<script setup>
import { ref, computed } from 'vue'
import { VIEW, pays, mexique, zones, reperes, noteCarte } from '../data/carte'
import RichText from './RichText'

// Projection équirectangulaire : suffisante pour une carte proche de l'équateur.
const W = (VIEW.lonMax - VIEW.lonMin) * VIEW.scale
const H = (VIEW.latMax - VIEW.latMin) * VIEW.scale
const x = (lon) => (lon - VIEW.lonMin) * VIEW.scale
const y = (lat) => (VIEW.latMax - lat) * VIEW.scale
const pt = ([lat, lon]) => `${x(lon).toFixed(1)},${y(lat).toFixed(1)}`
const pctX = (lon) => (x(lon) / W) * 100
const pctY = (lat) => (y(lat) / H) * 100

// ZEE approximatives : 200 milles nautiques ≈ 3,33° de latitude
const R = 3.33 * VIEW.scale
const eez = pays.map((p) => ({
  ...p,
  cercles: p.iles.map(([lat, lon]) => ({ cx: x(lon), cy: y(lat), rx: R / Math.cos((lat * Math.PI) / 180), ry: R }))
}))

const baja = 'M' + mexique.baja.map(pt).join(' L') + ' Z'
const continent =
  'M' + mexique.continent.map(pt).join(' L') + ` L${W},${y(16.4)} L${W},0 L${x(mexique.continent[0][1])},0 Z`

const ccz = zones.find((z) => z.id === 'ccz')
const penrhyn = zones.find((z) => z.id === 'penrhyn')
const cczPath = 'M' + ccz.poly.map(pt).join(' L') + ' Z'

const lons = [-160, -150, -140, -130, -120, -110, -100]
const lats = [20, 10, 0, -10, -20]

const items = Object.fromEntries([
  ...zones.map((z) => [z.id, { nom: z.nom, kicker: z.kicker, texte: z.texte, type: 'zone' }]),
  ...reperes.map((r) => [r.id, { nom: r.nom, kicker: r.kicker, texte: r.texte, type: 'pays' }])
])
const selected = ref('penrhyn')
const current = computed(() => items[selected.value])
const scaleKm = 9 * VIEW.scale // 1 000 km ≈ 9° de longitude à l'équateur
</script>

<template>
  <div class="geo">
    <figure class="geo-map card">
      <div class="geo-stage">
        <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Carte du Pacifique central : Polynésie française, îles Cook, Kiribati, Hawaï, zone de Clarion-Clipperton et bassin de South Penrhyn">
          <defs>
            <radialGradient id="geoSea" cx="45%" cy="55%" r="75%">
              <stop offset="0" stop-color="#0b3550" />
              <stop offset="1" stop-color="#05182a" />
            </radialGradient>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#ff8a9a" stroke-width="2" stroke-opacity="0.55" />
            </pattern>
          </defs>
          <rect :width="W" :height="H" fill="url(#geoSea)" />

          <!-- graticule -->
          <g class="grid">
            <line v-for="l in lons" :key="'lo' + l" :x1="x(l)" :x2="x(l)" y1="0" :y2="H" />
            <line v-for="l in lats" :key="'la' + l" x1="0" :x2="W" :y1="y(l)" :y2="y(l)" :class="{ eq: l === 0 }" />
            <text v-for="l in lons" :key="'tlo' + l" :x="x(l) + 4" :y="H - 8">{{ -l }}° O</text>
            <text v-for="l in lats" :key="'tla' + l" x="6" :y="y(l) - 5">{{ l === 0 ? 'Équateur' : Math.abs(l) + '° ' + (l > 0 ? 'N' : 'S') }}</text>
          </g>

          <!-- ZEE indicatives -->
          <g v-for="p in eez" :key="p.id" class="eez" :class="'eez-' + p.id" :style="{ '--c': p.couleur }">
            <ellipse v-for="(c, i) in p.cercles" :key="i" :cx="c.cx" :cy="c.cy" :rx="c.rx" :ry="c.ry" />
          </g>

          <!-- Mexique -->
          <path :d="continent" class="land" />
          <path :d="baja" class="land" />
          <text :x="x(-105)" :y="y(21.6)" class="land-label">MEXIQUE</text>
          <circle :cx="x(-114.72)" :cy="y(18.35)" r="2.4" class="islet" />
          <text :x="x(-114.72) + 6" :y="y(18.35) - 4" class="small-label">Clarion</text>
          <circle :cx="x(-109.2)" :cy="y(10.3)" r="2.4" class="islet" />
          <text :x="x(-109.2) + 6" :y="y(10.3) + 4" class="small-label">Clipperton</text>

          <!-- zone de Clarion-Clipperton -->
          <path
            :d="cczPath"
            class="zone zone-ccz"
            :class="{ on: selected === 'ccz' }"
            tabindex="0"
            role="button"
            aria-label="Zone de Clarion-Clipperton"
            @click="selected = 'ccz'"
            @keydown.enter="selected = 'ccz'"
          />
          <text :x="x(ccz.labelAt[1])" :y="y(ccz.labelAt[0])" class="zone-label" text-anchor="middle">
            <tspan :x="x(ccz.labelAt[1])" dy="0">Zone de</tspan>
            <tspan :x="x(ccz.labelAt[1])" dy="15">Clarion-Clipperton</tspan>
          </text>

          <!-- îles -->
          <g v-for="p in pays" :key="'i' + p.id" :style="{ fill: p.couleur }">
            <circle v-for="(il, i) in p.iles" :key="i" :cx="x(il[1])" :cy="y(il[0])" r="2.6" class="isle" />
          </g>
          <text v-for="p in pays" :key="'l' + p.id" :x="x(p.label.at[1])" :y="y(p.label.at[0])" class="country" :style="{ fill: p.couleur }" text-anchor="middle">
            {{ p.label.texte }}
          </text>
          <template v-for="p in pays" :key="'a' + p.id">
            <text v-for="a in p.archipels" :key="a.nom" :x="x(a.at[1])" :y="y(a.at[0])" class="small-label" text-anchor="middle">{{ a.nom }}</text>
          </template>

          <!-- bassin de South Penrhyn -->
          <g
            class="zone zone-penrhyn"
            :class="{ on: selected === 'penrhyn' }"
            tabindex="0"
            role="button"
            aria-label="Bassin de South Penrhyn, zone visée par ADSM"
            @click="selected = 'penrhyn'"
            @keydown.enter="selected = 'penrhyn'"
          >
            <circle :cx="x(penrhyn.centre[1])" :cy="y(penrhyn.centre[0])" :r="penrhyn.rayon * VIEW.scale" fill="url(#hatch)" />
            <circle :cx="x(penrhyn.centre[1])" :cy="y(penrhyn.centre[0])" :r="penrhyn.rayon * VIEW.scale" class="penrhyn-ring" />
          </g>
          <text :x="x(penrhyn.centre[1])" :y="y(penrhyn.centre[0]) + penrhyn.rayon * VIEW.scale + 16" class="zone-label penrhyn-label" text-anchor="middle">
            Zone visée par ADSM
          </text>

          <!-- échelle -->
          <g class="scale" :transform="`translate(${W - scaleKm - 30}, ${H - 44})`">
            <line x1="0" :x2="scaleKm" y1="0" y2="0" />
            <line x1="0" x2="0" y1="-5" y2="5" />
            <line :x1="scaleKm" :x2="scaleKm" y1="-5" y2="5" />
            <text :x="scaleKm / 2" y="-9" text-anchor="middle">1 000 km (à l’équateur)</text>
          </g>
        </svg>

        <!-- repères HTML (animation de pulsation gérée par le GPU) -->
        <button
          v-for="r in reperes"
          :key="r.id"
          class="beacon"
          :class="{ on: selected === r.id }"
          :style="{ left: pctX(r.at[1]) + '%', top: pctY(r.at[0]) + '%' }"
          :aria-label="r.nom"
          @click="selected = r.id"
        >
          <i></i>
        </button>
        <button
          class="beacon target"
          :class="{ on: selected === 'penrhyn' }"
          :style="{ left: pctX(penrhyn.centre[1]) + '%', top: pctY(penrhyn.centre[0]) + '%' }"
          aria-label="Zone visée par ADSM"
          @click="selected = 'penrhyn'"
        >
          <i></i>
        </button>
      </div>
      <figcaption class="geo-note">{{ noteCarte }}</figcaption>
    </figure>

    <aside class="geo-panel card">
      <div class="geo-chips" role="tablist" aria-label="Lieux de la carte">
        <button
          v-for="(it, id) in items"
          :key="id"
          role="tab"
          class="chip"
          :class="{ 'is-active': selected === id }"
          :aria-selected="selected === id"
          @click="selected = id"
        >
          {{ it.nom.split(' · ')[0] }}
        </button>
      </div>
      <Transition name="swap" mode="out-in">
        <div :key="selected" class="geo-info">
          <span class="geo-kicker">{{ current.kicker }}</span>
          <h4>{{ current.nom }}</h4>
          <RichText :text="current.texte" />
        </div>
      </Transition>
      <ul class="geo-legend">
        <li><i class="lg eez-lg"></i>ZEE (contour indicatif)</li>
        <li><i class="lg ccz-lg"></i>Zone de Clarion-Clipperton</li>
        <li><i class="lg pen-lg"></i>Haute mer visée par ADSM</li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.geo {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}
.geo-map {
  margin: 0;
  padding: 10px;
  overflow: hidden;
}
.geo-stage {
  position: relative;
}
.geo-stage svg {
  width: 100%;
  height: auto;
  border-radius: 12px;
}
.grid line {
  stroke: rgba(190, 240, 245, 0.08);
  stroke-width: 1;
}
.grid line.eq {
  stroke: rgba(190, 240, 245, 0.22);
  stroke-dasharray: 4 6;
}
.grid text {
  fill: rgba(234, 247, 248, 0.38);
  font: 11px var(--sans);
}
.eez ellipse {
  fill: var(--c);
}
.eez {
  opacity: 0.13;
}
.land {
  fill: #1d2a2c;
  stroke: rgba(234, 247, 248, 0.25);
  stroke-width: 1;
}
.land-label {
  fill: rgba(234, 247, 248, 0.55);
  font: 600 11px var(--sans);
  letter-spacing: 0.12em;
}
.islet {
  fill: rgba(234, 247, 248, 0.7);
}
.isle {
  stroke: #04131f;
  stroke-width: 1;
}
.country {
  font: 700 13px var(--sans);
  letter-spacing: 0.14em;
  paint-order: stroke;
  stroke: #05182a;
  stroke-width: 4px;
}
.small-label {
  fill: rgba(234, 247, 248, 0.62);
  font: italic 11.5px var(--serif);
  paint-order: stroke;
  stroke: #05182a;
  stroke-width: 3px;
}
.zone {
  cursor: pointer;
  outline: none;
  transition: opacity 0.3s;
}
.zone-ccz {
  fill: rgba(249, 199, 132, 0.12);
  stroke: var(--gold);
  stroke-width: 1.5;
  stroke-dasharray: 6 5;
}
.zone-ccz.on,
.zone-ccz:hover,
.zone-ccz:focus-visible {
  fill: rgba(249, 199, 132, 0.24);
}
.zone-label {
  fill: var(--gold);
  font: 600 12.5px var(--sans);
  paint-order: stroke;
  stroke: #05182a;
  stroke-width: 4px;
  pointer-events: none;
}
.penrhyn-ring {
  fill: none;
  stroke: var(--neg);
  stroke-width: 2;
}
.zone-penrhyn.on .penrhyn-ring,
.zone-penrhyn:hover .penrhyn-ring,
.zone-penrhyn:focus-visible .penrhyn-ring {
  stroke-width: 3;
}
.penrhyn-label {
  fill: var(--neg);
}
.scale line {
  stroke: rgba(234, 247, 248, 0.6);
  stroke-width: 1.5;
}
.scale text {
  fill: rgba(234, 247, 248, 0.6);
  font: 11px var(--sans);
}

.beacon {
  position: absolute;
  width: 26px;
  height: 26px;
  margin: -13px 0 0 -13px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  display: grid;
  place-items: center;
}
.beacon i {
  position: relative;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #04131f;
  border: 2px solid var(--accent);
  transition: transform 0.35s var(--ease), background 0.35s;
}
.beacon i::after {
  content: '';
  position: absolute;
  inset: -7px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  opacity: 0;
  animation: beacon 2.6s var(--ease) infinite;
  will-change: transform, opacity;
}
.beacon.target i {
  border-color: var(--neg);
}
.beacon.target i::after {
  border-color: var(--neg);
}
.beacon:hover i,
.beacon.on i {
  transform: scale(1.35);
  background: var(--accent);
}
.beacon.target:hover i,
.beacon.target.on i {
  background: var(--neg);
}
@keyframes beacon {
  0% {
    transform: scale(0.6);
    opacity: 0.9;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}
.geo-note {
  margin: 10px 6px 2px;
  font-size: 0.78rem;
  color: var(--ink-mute);
}

.geo-panel {
  padding: 22px;
}
.geo-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}
.geo-chips .chip {
  padding: 5px 12px;
  font-size: 0.8rem;
}
.geo-kicker {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
  margin-bottom: 6px;
}
.geo-info h4 {
  font-size: 1.45rem;
  margin-bottom: 10px;
}
.geo-info :deep(p) {
  color: var(--ink-soft);
  font-size: 0.95rem;
  margin: 0;
}
.geo-legend {
  list-style: none;
  margin: 20px 0 0;
  padding: 16px 0 0;
  border-top: 1px solid var(--line);
  display: grid;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--ink-soft);
}
.geo-legend li {
  display: flex;
  align-items: center;
  gap: 10px;
}
.lg {
  width: 22px;
  height: 14px;
  border-radius: 4px;
  flex: none;
}
.eez-lg {
  background: linear-gradient(90deg, rgba(95, 240, 216, 0.35), rgba(249, 199, 132, 0.35), rgba(201, 182, 255, 0.35));
}
.ccz-lg {
  background: rgba(249, 199, 132, 0.2);
  border: 1.5px dashed var(--gold);
}
.pen-lg {
  border: 2px solid var(--neg);
  background: repeating-linear-gradient(45deg, rgba(255, 138, 154, 0.5) 0 2px, transparent 2px 6px);
}

@media (max-width: 960px) {
  .geo {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .grid text,
  .small-label {
    display: none;
  }
}
</style>
