<script setup>
import { ref, computed } from 'vue'
import { enjeux, enjeuxIntro, cadrages } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import CountUp from '../CountUp.vue'
import { openActor } from '../../composables/store'

const selected = ref('juridique')
const current = computed(() => enjeux.find((e) => e.id === selected.value))
const direction = ref(1)
function pick(id) {
  const a = enjeux.findIndex((e) => e.id === selected.value)
  const b = enjeux.findIndex((e) => e.id === id)
  direction.value = b >= a ? 1 : -1
  selected.value = id
  // sur mobile, le détail est sous la liste : on l'amène à l'écran
  if (window.innerWidth < 960 && detailEl.value) {
    setTimeout(() => detailEl.value.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
}
const detailEl = ref(null)

const lens = ref(0)
const lensItem = computed(() => cadrages.items[lens.value])
</script>

<template>
  <section id="enjeux" class="section">
    <div class="container">
      <SectionHead num="II" kicker="Zone bathypélagique · 1 000 – 4 000 m" title="Droit, science, métaux, souveraineté : quatre enjeux classés" depth="2 400 m">
        <RichText :text="enjeuxIntro" />
      </SectionHead>

      <div class="enjeux">
        <div class="pyramid" role="tablist" aria-label="Enjeux par ordre d’importance">
          <button
            v-for="(e, i) in enjeux"
            :key="e.id"
            role="tab"
            class="layer"
            :class="{ 'is-active': selected === e.id }"
            :style="{ '--c': e.color, '--w': 100 - i * 11 + '%' }"
            :aria-selected="selected === e.id"
            @click="pick(e.id)"
            v-reveal="i * 100"
          >
            <span class="layer-rank">{{ e.rank }}</span>
            <span class="layer-body">
              <span class="layer-label">{{ e.label }}</span>
              <span class="layer-qualif">{{ e.qualif }}</span>
            </span>
          </button>
          <p class="pyramid-note">Du plus important (1) au moins central (4) pour la question « qui décide ? ».</p>
        </div>

        <div ref="detailEl" class="detail card" :style="{ '--c': current.color }" v-reveal="{ from: 'right' }">
          <Transition :name="direction > 0 ? 'down' : 'up'" mode="out-in">
            <article :key="current.id">
              <div class="detail-top">
                <span class="detail-rank">Rang {{ current.rank }}</span>
                <span class="detail-why">{{ current.question }} — {{ current.why }}</span>
              </div>
              <h3>{{ current.heading }}</h3>
              <div class="arene">
                <span class="arene-label">Arènes</span>
                <span v-for="a in current.arene" :key="a" class="arene-chip">{{ a }}</span>
              </div>
              <div v-if="current.stats" class="stats">
                <div v-for="s in current.stats" :key="s.label" class="stat">
                  <span class="stat-v">−<CountUp :to="s.value" suffix=" %" :duration="1400" /></span>
                  <span class="stat-bar"><i :style="{ width: s.value + '%' }"></i></span>
                  <span class="stat-l">{{ s.label }}</span>
                </div>
              </div>
              <div class="prose">
                <RichText v-for="(p, i) in current.paragraphs" :key="i" :text="p" />
              </div>
            </article>
          </Transition>
        </div>
      </div>

      <!-- Cadrages concurrents -->
      <div class="sub">
        <span class="eyebrow" v-reveal>5. Des enjeux redéfinis par les acteurs</span>
        <h3 class="sub-title cad-title" v-reveal="80">Un même projet, cinq problèmes différents</h3>
        <div class="cad-intro">
          <RichText :text="cadrages.intro" class="prose" v-reveal="120" />
          <div class="callon-ex card" v-reveal="{ from: 'right', delay: 160 }">
            <span class="arene-label">Le cas étudié par Callon : un même objet, le véhicule électrique</span>
            <div v-for="c in cadrages.callonExemple" :key="c.who" class="callon-row">
              <strong>{{ c.who }}</strong>
              <span class="callon-chips">
                <span v-for="x in c.enjeux" :key="x" class="mini-chip">{{ x }}</span>
              </span>
            </div>
          </div>
        </div>

        <div class="lens" v-reveal>
          <div class="lens-actors" role="tablist" aria-label="Choisir un acteur">
            <button
              v-for="(it, i) in cadrages.items"
              :key="it.actor"
              role="tab"
              class="chip"
              :class="{ 'is-active': lens === i }"
              :aria-selected="lens === i"
              @click="lens = i"
            >
              {{ it.actor }}
            </button>
          </div>

          <div class="lens-stage card">
            <div class="lens-enjeux" aria-hidden="true">
              <span
                v-for="e in enjeux"
                :key="e.id"
                class="lens-enjeu"
                :class="{ lit: lensItem.enjeux.includes(e.id) }"
                :style="{ '--c': e.color }"
              >
                {{ e.chip }}
              </span>
            </div>
            <Transition name="swap" mode="out-in">
              <div :key="lens" class="lens-quote">
                <span class="lens-who">{{ lensItem.pour }}, le problème est…</span>
                <RichText :text="lensItem.definition" tag="blockquote" />
                <div class="lens-foot">
                  <span class="lens-label">Enjeu mis en avant : <strong>{{ lensItem.label }}</strong></span>
                  <button class="btn lens-btn" @click="openActor(lensItem.actorId)">Voir la fiche acteur</button>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <div class="cad-conclusion" v-reveal>
          <RichText :text="cadrages.conclusion" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enjeux {
  display: grid;
  grid-template-columns: 0.9fr 1.2fr;
  gap: clamp(24px, 4vw, 48px);
  align-items: start;
}
.pyramid {
  display: grid;
  gap: 10px;
  justify-items: center;
  position: sticky;
  top: calc(var(--nav-h) + 24px);
}
.layer {
  width: var(--w);
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  text-align: left;
  border-radius: 16px;
  border: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
  background: color-mix(in srgb, var(--c) 7%, rgba(4, 26, 42, 0.5));
  transition: background 0.45s var(--ease), border-color 0.45s var(--ease), box-shadow 0.45s var(--ease),
    transform 0.45s var(--ease);
}
.layer:hover {
  transform: scale(1.02);
  border-color: var(--c);
}
.layer.is-active {
  background: color-mix(in srgb, var(--c) 22%, rgba(4, 26, 42, 0.6));
  border-color: var(--c);
  box-shadow: 0 0 0 1px var(--c), 0 10px 40px -10px color-mix(in srgb, var(--c) 60%, transparent);
}
.layer-rank {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  font-family: var(--serif);
  font-size: 1.25rem;
  color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 50%, transparent);
  transition: background 0.4s, color 0.4s;
}
.layer.is-active .layer-rank {
  background: var(--c);
  color: #04131f;
}
.layer-body {
  display: grid;
}
.layer-label {
  font-weight: 600;
}
.layer-qualif {
  font-size: 0.86rem;
  line-height: 1.35;
  color: var(--ink-soft);
  margin-top: 2px;
}
.pyramid-note {
  font-size: 0.8rem;
  color: var(--ink-mute);
  margin-top: 6px;
  text-align: center;
}

.detail {
  scroll-margin-top: calc(var(--nav-h) + 16px);
  padding: clamp(24px, 3.5vw, 40px);
  min-height: 480px;
  border-top: 2px solid var(--c);
  transition: border-color 0.5s var(--ease);
  overflow: hidden;
}
.detail-top {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.detail-rank {
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--c);
  color: #04131f;
  font-size: 0.78rem;
  font-weight: 700;
}
.detail-why {
  font-size: 0.88rem;
  color: var(--ink-mute);
}
.detail h3 {
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  margin-bottom: 18px;
}
.arene {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 22px;
}
.arene-label {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
  font-weight: 600;
  margin-right: 4px;
}
.arene-chip {
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.84rem;
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
  color: var(--c);
}
.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}
.stat {
  display: grid;
  gap: 8px;
  padding: 16px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.2);
}
.stat-v {
  font-family: var(--serif);
  font-size: 2.2rem;
  line-height: 1;
  color: var(--neg);
}
.stat-bar {
  height: 6px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.stat-bar i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--neg);
  animation: grow 1.4s var(--ease) both 0.2s;
  transform-origin: left;
}
@keyframes grow {
  from {
    transform: scaleX(0);
  }
}
.stat-l {
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.down-enter-active,
.down-leave-active,
.up-enter-active,
.up-leave-active {
  transition: opacity 0.3s var(--ease), transform 0.4s var(--ease);
}
.down-enter-from,
.up-leave-to {
  opacity: 0;
  transform: translateY(22px);
}
.down-leave-to,
.up-enter-from {
  opacity: 0;
  transform: translateY(-22px);
}

.cad-title {
  margin-top: 14px;
}
.cad-intro {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 32px;
  align-items: start;
  margin-bottom: 36px;
}
.callon-ex {
  padding: 22px;
  display: grid;
  gap: 14px;
}
.callon-row {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 12px;
  align-items: start;
}
.callon-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mini-chip {
  font-size: 0.78rem;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--line);
}

.lens-actors {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.lens-stage {
  padding: clamp(24px, 4vw, 44px);
  overflow: hidden;
}
.lens-enjeux {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 30px;
}
.lens-enjeu {
  text-align: center;
  padding: 10px 8px;
  border-radius: 12px;
  font-size: 0.85rem;
  border: 1px dashed var(--line-strong);
  color: var(--ink-mute);
  transition: background-color 0.5s var(--ease), color 0.5s var(--ease), border-color 0.5s var(--ease),
    box-shadow 0.5s var(--ease), transform 0.5s var(--ease), opacity 0.5s var(--ease);
  opacity: 0.6;
}
.lens-enjeu.lit {
  opacity: 1;
  border-style: solid;
  border-color: var(--c);
  color: #04131f;
  background: var(--c);
  font-weight: 600;
  box-shadow: 0 0 26px -4px var(--c);
  transform: translateY(-3px);
}
.lens-who {
  font-size: 0.85rem;
  color: var(--ink-mute);
}
.lens-quote :deep(blockquote) {
  margin: 10px 0 22px;
  font-family: var(--serif);
  font-size: clamp(1.4rem, 2.8vw, 2.2rem);
  line-height: 1.25;
}
.lens-quote :deep(blockquote .cite) {
  font-family: var(--sans);
  font-size: 0.9rem;
}
.lens-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.lens-label {
  color: var(--ink-soft);
  font-size: 0.95rem;
}
.lens-btn {
  padding: 9px 18px;
  font-size: 0.88rem;
}
.cad-conclusion {
  margin-top: 28px;
  padding: 20px 24px;
  border-left: 2px solid var(--c-pol);
  background: linear-gradient(90deg, rgba(201, 182, 255, 0.08), transparent);
  border-radius: 0 14px 14px 0;
  max-width: 80ch;
}
.cad-conclusion :deep(p) {
  margin: 0;
  color: var(--ink-soft);
}

@media (max-width: 960px) {
  .enjeux,
  .cad-intro {
    grid-template-columns: 1fr;
  }
  .pyramid {
    position: static;
  }
  .lens-enjeux {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .layer {
    width: 100%;
  }
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
