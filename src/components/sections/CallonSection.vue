<script setup>
import { callon } from '../../data/content'
import SectionHead from '../SectionHead.vue'
import RichText from '../RichText'
import CountUp from '../CountUp.vue'
import Icon from '../Icon.vue'
</script>

<template>
  <section id="callon" class="section">
    <div class="container">
      <SectionHead kicker="5. Une lecture par la grille de Callon" title="La procédure laisse-t-elle une place aux Polynésiens ?" depth="4 800 m">
        <RichText :text="callon.intro" />
      </SectionHead>

      <div class="callon">
        <div class="groups">
          <div v-for="(g, gi) in callon.groupes" :key="g.title" class="group" v-reveal="gi * 120">
            <span class="group-title">{{ g.title }}</span>
            <div
              v-for="(c, ci) in g.criteres"
              :key="c.name"
              class="crit"
              :class="{ ok: c.ok }"
              :style="{ '--i': gi * 3 + ci }"
            >
              <span class="crit-icon"><Icon :name="c.ok ? 'check' : 'minus'" :size="18" /></span>
              <span class="crit-name">{{ c.name }}</span>
              <span class="crit-state">{{ c.ok ? 'Réelle' : 'Faible' }}</span>
              <span v-if="c.note" class="crit-note">{{ c.note }}</span>
            </div>
          </div>
        </div>

        <div class="constats">
          <span class="group-title" v-reveal>Ce que montre la procédure américaine</span>
          <div v-for="(c, i) in callon.constats" :key="i" class="constat card" v-reveal="i * 120">
            <span class="constat-v">
              <CountUp v-if="c.value != null" :to="c.value" :suffix="c.suffix" :duration="1000" />
              <template v-else>{{ c.text }}</template>
            </span>
            <span class="constat-l">{{ c.label }}</span>
          </div>
        </div>
      </div>

      <div class="bilan" v-reveal>
        <RichText :text="callon.bilan" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.callon {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: clamp(24px, 4vw, 56px);
  align-items: start;
}
.groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.group {
  display: grid;
  gap: 10px;
}
.group-title {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
  font-weight: 600;
  margin-bottom: 4px;
}
.crit {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.025);
  transition: transform 0.4s var(--ease), border-color 0.4s;
}
.crit:hover {
  transform: translateX(4px);
}
.crit-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 125, 143, 0.12);
  color: var(--neg);
}
.crit-name {
  font-weight: 600;
}
.crit-state {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--neg);
}
.crit.ok {
  border-color: rgba(95, 240, 216, 0.45);
  background: rgba(95, 240, 216, 0.07);
}
.crit.ok .crit-icon {
  background: var(--accent);
  color: var(--accent-ink);
  box-shadow: var(--glow);
}
.crit.ok .crit-state {
  color: var(--accent);
}
.crit-note {
  grid-column: 2 / -1;
  font-size: 0.85rem;
  color: var(--ink-soft);
}
.constats {
  display: grid;
  gap: 12px;
}
.constat {
  display: grid;
  grid-template-columns: 110px 1fr;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
}
.constat-v {
  font-family: var(--serif);
  font-size: 2.3rem;
  line-height: 1;
  color: var(--gold);
}
.constat-l {
  color: var(--ink-soft);
}
.bilan {
  margin-top: 40px;
  padding: 24px 28px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: linear-gradient(90deg, rgba(255, 125, 143, 0.07), transparent);
  max-width: 900px;
}
.bilan :deep(p) {
  margin: 0;
  font-size: 1.05rem;
  color: var(--ink-soft);
}
@media (max-width: 960px) {
  .callon {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .groups {
    grid-template-columns: 1fr;
  }
  .constat {
    grid-template-columns: 80px 1fr;
  }
}
</style>
