<script setup>
import { conclusion } from '../../data/content'
import RichText from '../RichText'
import Icon from '../Icon.vue'
import { scrollToId } from '../../composables/useDepth'

// champ de nodules (positions pseudo-aléatoires mais stables)
const field = Array.from({ length: 64 }, (_, i) => {
  const r = (n) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1
  const a = Math.abs(r(1))
  const b = Math.abs(r(2))
  const c = Math.abs(r(3))
  return { x: a * 100, y: 30 + b * 62, s: 6 + c * 16, d: c * 3 }
})
</script>

<template>
  <section id="conclusion" class="section conclusion">
    <div class="container">
      <span class="eyebrow" v-reveal>Conclusion · Plaine abyssale</span>
      <h2 class="c-title" v-reveal="80">Rien n’est tranché : une demande en cours, des compétences disputées</h2>
      <div class="c-text">
        <RichText v-for="(p, i) in conclusion.paragraphs" :key="i" :text="p" v-reveal="160 + i * 100" />
      </div>
      <p class="c-question" v-reveal="{ from: 'scale', delay: 200 }">{{ conclusion.question }}</p>
      <div class="c-actions" v-reveal>
        <button class="btn btn-primary" @click="scrollToId('surface')">
          <Icon name="up" :size="16" /> Remonter à la surface
        </button>
        <button class="btn" @click="scrollToId('annexes')">Glossaire et sources</button>
      </div>
    </div>

    <div class="seafloor" aria-hidden="true">
      <span
        v-for="(n, i) in field"
        :key="i"
        class="nod"
        :style="{ left: n.x + '%', top: n.y + '%', width: n.s + 'px', height: n.s * 0.72 + 'px' }"
      ></span>
      <span class="depth-mark">≈ 5 500 m</span>
    </div>
  </section>
</template>

<style scoped>
.conclusion {
  padding-bottom: 0;
  overflow: hidden;
}
.c-title {
  font-size: clamp(2.4rem, 5.4vw, 4.2rem);
  margin: 18px 0 30px;
  max-width: 22ch;
}
.c-text {
  max-width: 70ch;
  font-size: 1.1rem;
  color: var(--ink-soft);
}
.c-question {
  margin: 48px 0 36px;
  max-width: 28ch;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(1.8rem, 3.8vw, 3rem);
  line-height: 1.2;
  background: linear-gradient(100deg, #eaf7f8 20%, var(--accent) 60%, var(--c-jur));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.c-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.seafloor {
  position: relative;
  height: 260px;
  margin-top: 90px;
  background: radial-gradient(120% 100% at 50% 100%, rgba(40, 34, 26, 0.9), rgba(12, 14, 16, 0.6) 55%, transparent 75%);
  mask-image: linear-gradient(transparent, black 40%);
}
.nod {
  position: absolute;
  border-radius: 48% 52% 45% 55% / 55% 45% 55% 45%;
  background: radial-gradient(circle at 35% 30%, #6d5f4c, #2a2219 70%);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.5);
}
.depth-mark {
  position: absolute;
  right: 4%;
  bottom: 18px;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  color: var(--ink-mute);
}
</style>
