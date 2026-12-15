<script setup>
import { ref, computed } from 'vue'
import { acteurs, signs, nonHumains, nonHumainsParEnjeu } from '../../data/acteurs'
import { enjeux } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import Icon from '../Icon.vue'
import { openActor } from '../../composables/store'
import { scrollToId } from '../../composables/useDepth'

const filter = ref('all')
const filters = computed(() => [
  { id: 'all', label: 'Tous les acteurs', count: acteurs.length, color: 'var(--ink)' },
  ...enjeux.map((e) => ({
    id: e.id,
    label: e.chip,
    count: acteurs.filter((a) => a.enjeux.includes(e.id)).length,
    color: e.color
  }))
])
const visible = computed(() =>
  filter.value === 'all' ? acteurs : acteurs.filter((a) => a.enjeux.includes(filter.value))
)
const enjeuColor = (id) => enjeux.find((e) => e.id === id)?.color
const enjeuLabel = (id) => enjeux.find((e) => e.id === id)?.chip
const nhForFilter = computed(() => (filter.value === 'all' ? null : nonHumainsParEnjeu[filter.value]))

function glow(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
}

const flipped = ref(new Set())
function flip(id) {
  const s = new Set(flipped.value)
  s.has(id) ? s.delete(id) : s.add(id)
  flipped.value = s
}
</script>

<template>
  <section id="acteurs" class="section">
    <div class="container">
      <SectionHead num="III" kicker="Zone abyssopélagique · 4 000 – 6 000 m" title="Qui pousse, qui bloque, qui hésite" depth="3 500 m">
        <p>
          Un acteur est un individu ou un groupe concerné et capable d’intervenir sur le problème. Comme le demande la
          consigne, on part des enjeux pour identifier qui intervient sur chacun. Cliquez sur un acteur pour ouvrir sa
          fiche en six dimensions.
        </p>
      </SectionHead>

      <div class="filters" v-reveal role="tablist" aria-label="Filtrer par enjeu">
        <button
          v-for="f in filters"
          :key="f.id"
          class="chip"
          role="tab"
          :aria-selected="filter === f.id"
          :class="{ 'is-active': filter === f.id }"
          @click="filter = f.id"
        >
          <span v-if="f.id !== 'all'" class="dot" :style="{ color: f.color }"></span>
          {{ f.label }}
          <span class="count">{{ f.count }}</span>
        </button>
      </div>

      <Transition name="swap">
        <p v-if="nhForFilter" class="nh-hint" :key="filter">
          Acteurs non humains de cet enjeu :
          <span v-for="n in nhForFilter" :key="n" class="nh-chip">{{ n }}</span>
        </p>
      </Transition>

      <TransitionGroup name="list" tag="div" class="grid">
        <button
          v-for="a in visible"
          :key="a.id"
          class="actor"
          :class="{ main: a.main }"
          @click="openActor(a.id)"
          @pointermove="glow"
        >
          <span class="actor-top">
            <span class="actor-dots">
              <span
                v-for="e in a.enjeux"
                :key="e"
                class="dot"
                :style="{ color: enjeuColor(e) }"
                :title="enjeuLabel(e)"
              ></span>
            </span>
            <span v-if="a.sign" class="sign" :class="signs[a.sign].cls" :title="signs[a.sign].label">
              {{ signs[a.sign].symbol }}
            </span>
            <span v-else class="secondary">Acteur secondaire</span>
          </span>
          <span class="actor-name">{{ a.name }}</span>
          <span class="actor-person">{{ a.person }}</span>
          <span v-if="a.fiche" class="actor-role">{{ a.fiche.identite }}</span>
          <span class="actor-foot">
            <span v-if="a.influence" class="influence" :title="'Influence : ' + a.influenceLabel">
              <i v-for="n in 3" :key="n" :class="{ on: n <= a.influence }"></i>
              <small>Influence</small>
            </span>
            <span class="open">
              {{ a.fiche ? 'Fiche' : 'Actions' }}
              <Icon name="arrow" :size="16" />
            </span>
          </span>
        </button>
      </TransitionGroup>

      <div class="legend" v-reveal>
        <span><b class="sign pos">+</b> Favorable au projet</span>
        <span><b class="sign neg">−</b> Opposé</span>
        <span><b class="sign neu">=</b> Neutre</span>
        <span><b class="sign pru">~</b> Prudent</span>
      </div>

      <!-- Acteurs non humains -->
      <div class="sub">
        <span class="eyebrow" v-reveal>3. Les acteurs non humains</span>
        <h3 class="sub-title nh-title" v-reveal="80">Une machine, une liste, un chiffre : ce qui pèse sans être humain</h3>
        <p class="lead" v-reveal="120">
          Le cours inclut tout élément matériel ou immatériel qui agit ou influence la situation : objet technique, règle,
          donnée, animal, lieu. Retournez les cartes.
        </p>
        <div class="nh-grid">
          <div
            v-for="(n, i) in nonHumains"
            :key="n.id"
            class="flip"
            role="button"
            tabindex="0"
            :class="{ 'is-flipped': flipped.has(n.id) }"
            @click="flip(n.id)"
            @keydown.enter.prevent="flip(n.id)"
            @keydown.space.prevent="flip(n.id)"
            :aria-pressed="flipped.has(n.id)"
            :aria-label="n.name + ' — ' + n.type"
            v-reveal="i * 90"
          >
            <span class="flip-inner">
              <span class="face front">
                <span class="nh-icon"><Icon :name="n.icon" :size="30" /></span>
                <span class="nh-type">{{ n.type }}</span>
                <span class="nh-name">{{ n.name }}</span>
                <span class="nh-hintline">Rôle dans la controverse ↻</span>
              </span>
              <span class="face back">
                <span class="nh-type">{{ n.type }}</span>
                <RichText :text="n.role" tag="span" class="nh-role" />
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="to-map" v-reveal>
        <p>Comment ces acteurs s’allient-ils et s’opposent-ils ?</p>
        <button class="btn btn-primary" @click="scrollToId('carte')">
          Explorer la carte enjeux-acteurs <Icon name="arrow" :size="16" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}
.count {
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
}
.chip.is-active .count {
  background: rgba(0, 0, 0, 0.15);
}
.nh-hint {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--ink-mute);
  margin-bottom: 18px;
}
.nh-chip {
  padding: 3px 10px;
  border-radius: 8px;
  border: 1px dashed var(--line-strong);
  color: var(--ink-soft);
  font-size: 0.82rem;
}
.grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 8px;
}
.actor {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  padding: 20px 20px 18px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: rgba(6, 26, 42, 0.78);
  min-height: 210px;
  overflow: hidden;
  transition: transform 0.5s var(--ease), border-color 0.4s var(--ease), background 0.4s var(--ease),
    box-shadow 0.5s var(--ease), opacity 0.5s var(--ease);
}
.actor::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 0%), rgba(95, 240, 216, 0.12), transparent 40%);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.actor:hover {
  transform: translateY(-6px);
  border-color: rgba(95, 240, 216, 0.5);
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(95, 240, 216, 0.15);
}
.actor:hover::before {
  opacity: 1;
}
.actor:not(.main) {
  background: rgba(6, 26, 42, 0.5);
  border-style: dashed;
}
.actor-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.actor-dots {
  display: flex;
  gap: 5px;
}
.sign {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-weight: 700;
  font-size: 1rem;
  font-style: normal;
  border: 1px solid currentColor;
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
.secondary {
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-mute);
}
.actor-name {
  font-family: var(--serif);
  font-size: 1.25rem;
  line-height: 1.2;
}
.actor-person {
  font-size: 0.82rem;
  color: var(--accent);
}
.actor-role {
  font-size: 0.88rem;
  color: var(--ink-mute);
  margin-top: 6px;
  line-height: 1.45;
}
.actor-foot {
  margin-top: auto;
  padding-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.influence {
  display: flex;
  align-items: center;
  gap: 3px;
}
.influence i {
  width: 14px;
  height: 5px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.12);
}
.influence i.on {
  background: var(--accent);
}
.influence small {
  margin-left: 6px;
  font-size: 0.72rem;
  color: var(--ink-mute);
}
.open {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  font-size: 0.82rem;
  color: var(--ink-mute);
  transition: color 0.3s, gap 0.3s var(--ease);
}
.actor:hover .open {
  color: var(--accent);
  gap: 10px;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 22px;
  font-size: 0.85rem;
  color: var(--ink-mute);
}
.legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.legend .sign {
  width: 22px;
  height: 22px;
  font-size: 0.85rem;
}

.nh-title {
  margin-top: 14px;
}
.nh-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 30px;
}
.flip {
  cursor: pointer;
  outline-offset: 4px;
  perspective: 1200px;
  min-height: 220px;
  text-align: left;
}
.flip-inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  min-height: 220px;
  transform-style: preserve-3d;
  transition: transform 0.9s var(--ease);
}
.flip.is-flipped .flip-inner {
  transform: rotateY(180deg);
}
@media (hover: hover) {
  .flip:hover .flip-inner {
    transform: rotateY(180deg);
  }
  .flip.is-flipped:hover .flip-inner {
    transform: rotateY(180deg);
  }
}
.face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 22px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.front {
  background: linear-gradient(160deg, rgba(14, 60, 80, 0.6), rgba(4, 20, 34, 0.6));
}
.back {
  transform: rotateY(180deg);
  background: linear-gradient(160deg, rgba(95, 240, 216, 0.14), rgba(4, 20, 34, 0.85));
  border-color: rgba(95, 240, 216, 0.4);
  justify-content: center;
  gap: 10px;
}
.nh-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(249, 199, 132, 0.12);
  color: var(--gold);
  margin-bottom: auto;
}
.nh-type {
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  margin-top: 16px;
}
.nh-name {
  font-family: var(--serif);
  font-size: 1.2rem;
  line-height: 1.25;
  margin-top: 4px;
}
.nh-hintline {
  margin-top: 10px;
  font-size: 0.75rem;
  color: var(--ink-mute);
}
.nh-role {
  font-size: 0.95rem;
  color: var(--ink);
  line-height: 1.5;
}

.to-map {
  margin-top: 72px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 26px 30px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: linear-gradient(90deg, rgba(95, 240, 216, 0.08), rgba(143, 211, 255, 0.04));
}
.to-map p {
  margin: 0;
  font-family: var(--serif);
  font-size: 1.35rem;
}

@media (max-width: 900px) {
  .nh-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .nh-grid {
    grid-template-columns: 1fr;
  }
}
</style>
