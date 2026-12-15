<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { intro, meta } from '../../data/content'
import RichText from '../RichText'
import Icon from '../Icon.vue'
import { scrollToId } from '../../composables/useDepth'

// Petite animation : les pistes écartées se barrent une à une, puis le sujet retenu s'allume.
const pistesEl = ref(null)
const played = ref(false)
let io
onMounted(() => {
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        played.value = true
        io.disconnect()
      }
    },
    { threshold: 0.6 }
  )
  io.observe(pistesEl.value)
})
onBeforeUnmount(() => io?.disconnect())
const activeQ = ref(0)
</script>

<template>
  <section id="introduction" class="section intro">
    <div class="container">
      <div class="intro-grid">
        <div>
          <span class="eyebrow" v-reveal>Introduction · Zone épipélagique</span>
          <h2 class="intro-title" v-reveal="80">
            Un <em>bien commun</em> à des milliers de mètres sous la surface
          </h2>
          <div class="prose" v-reveal="160">
            <RichText v-for="(p, i) in intro.paragraphs" :key="i" :text="p" />
          </div>
        </div>

        <div class="pistes card" ref="pistesEl" :class="{ played }" v-reveal="{ from: 'right', delay: 200 }">
          <span class="pistes-label">Pistes explorées</span>
          <ul>
            <li v-for="(p, i) in intro.pistes" :key="p" :style="{ '--i': i }">
              <span>{{ p }}</span>
            </li>
            <li class="retenu" :style="{ '--i': intro.pistes.length }">
              <Icon name="spark" :size="18" />
              <span>{{ intro.retenu }}</span>
            </li>
          </ul>
          <p class="pistes-note">
            Retenu parce que le droit international les qualifie de « patrimoine commun de l’humanité ».
          </p>
        </div>
      </div>

      <div class="sub">
        <h3 class="sub-title" v-reveal>Patrimoine, souveraineté, écologie : trois façons de dire « commun »</h3>
        <div class="conceptions">
          <article
            v-for="(c, i) in intro.conceptions"
            :key="c.id"
            class="concept card"
            v-reveal="i * 120"
          >
            <span class="concept-icon"><Icon :name="c.icon" :size="26" /></span>
            <h4>{{ c.title }}</h4>
            <p>{{ c.text }}</p>
            <span class="concept-n">0{{ i + 1 }}</span>
          </article>
        </div>
      </div>

      <div class="sub problem">
        <div class="problem-main" v-reveal>
          <span class="eyebrow">Problématique</span>
          <p class="problem-q">Qui doit décider de l’avenir des grands fonds marins qui bordent la Polynésie française ?</p>
        </div>
        <div class="questions" v-reveal="120">
          <span class="questions-label">Questions secondaires</span>
          <ol>
            <li
              v-for="(q, i) in meta.questions"
              :key="i"
              :class="{ 'is-active': activeQ === i }"
              @mouseenter="activeQ = i"
              @focusin="activeQ = i"
              tabindex="0"
            >
              <span class="q-n">{{ i + 1 }}</span>
              <span class="q-t">{{ q }}</span>
            </li>
          </ol>
        </div>
      </div>

      <div class="plan" v-reveal>
        <span class="questions-label">Plan de la plongée</span>
        <div class="plan-items">
          <button v-for="p in intro.plan" :key="p.n" class="plan-item" @click="scrollToId(p.target)">
            <span class="plan-n">{{ p.n }}</span>
            <span class="plan-t">{{ p.text }}</span>
            <Icon name="arrow" :size="18" class="plan-arrow" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: clamp(32px, 6vw, 80px);
  align-items: center;
}
.intro-title {
  font-size: clamp(2.1rem, 4.4vw, 3.4rem);
  margin: 18px 0 26px;
  max-width: 17ch;
}
.intro-title em {
  color: var(--accent);
}
.pistes {
  padding: 28px;
}
.pistes-label,
.questions-label {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-mute);
  font-weight: 600;
  margin-bottom: 16px;
}
.pistes ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.pistes li {
  position: relative;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--line);
  color: var(--ink-soft);
  transition: opacity 0.6s var(--ease), color 0.6s var(--ease);
  transition-delay: calc(0.3s + var(--i) * 0.28s);
}
.pistes li:not(.retenu) span {
  background: linear-gradient(currentColor, currentColor) no-repeat 0 55% / 0% 1px;
  transition: background-size 0.6s var(--ease);
  transition-delay: calc(0.3s + var(--i) * 0.28s);
}
.played li:not(.retenu) {
  opacity: 0.45;
}
.played li:not(.retenu) span {
  background-size: 100% 1px;
}
.retenu {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  transform-origin: left;
}
.played .retenu {
  color: var(--accent-ink) !important;
  background: var(--accent);
  border-color: var(--accent) !important;
  box-shadow: var(--glow);
  animation: pop 0.7s var(--ease) both;
  animation-delay: calc(0.3s + var(--i) * 0.28s);
}
@keyframes pop {
  0% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.04);
  }
  100% {
    transform: scale(1);
  }
}
.pistes-note {
  margin: 18px 0 0;
  font-size: 0.88rem;
  color: var(--ink-mute);
}

.conceptions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.concept {
  position: relative;
  padding: 30px 28px 34px;
  overflow: hidden;
  transition: transform 0.5s var(--ease), border-color 0.5s var(--ease), background 0.5s var(--ease);
}
.concept:hover {
  transform: translateY(-6px);
  border-color: rgba(95, 240, 216, 0.45);
  background: rgba(14, 60, 80, 0.45);
}
.concept-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: rgba(95, 240, 216, 0.1);
  color: var(--accent);
  margin-bottom: 22px;
  transition: transform 0.6s var(--ease);
}
.concept:hover .concept-icon {
  transform: rotate(-8deg) scale(1.08);
}
.concept h4 {
  font-size: 1.4rem;
  margin-bottom: 10px;
}
.concept p {
  color: var(--ink-soft);
  margin: 0;
}
.concept-n {
  position: absolute;
  right: 20px;
  top: 14px;
  font-family: var(--serif);
  font-size: 3.4rem;
  color: rgba(255, 255, 255, 0.05);
  line-height: 1;
}

.problem {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}
.problem-q {
  font-family: var(--serif);
  font-size: clamp(1.7rem, 3.2vw, 2.5rem);
  line-height: 1.2;
  margin-top: 18px;
}
.questions ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 4px;
}
.questions li {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  color: var(--ink-mute);
  cursor: default;
  transition: background 0.4s var(--ease), color 0.4s var(--ease);
}
.questions li.is-active {
  background: rgba(255, 255, 255, 0.05);
  color: var(--ink);
}
.q-n {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  font-size: 0.85rem;
  transition: background 0.4s var(--ease), color 0.4s, border-color 0.4s;
}
.questions li.is-active .q-n {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.plan {
  margin-top: 72px;
}
.plan-items {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.plan-item {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  text-align: left;
  padding: 18px 20px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.03);
  transition: border-color 0.4s var(--ease), background 0.4s var(--ease), transform 0.4s var(--ease);
}
.plan-item:hover {
  border-color: var(--accent);
  background: rgba(95, 240, 216, 0.06);
  transform: translateY(-3px);
}
.plan-n {
  font-family: var(--serif);
  font-size: 1.6rem;
  color: var(--accent);
  min-width: 28px;
}
.plan-t {
  font-size: 0.95rem;
  color: var(--ink-soft);
}
.plan-arrow {
  color: var(--ink-mute);
  transition: transform 0.4s var(--ease), color 0.4s;
}
.plan-item:hover .plan-arrow {
  transform: translateX(4px);
  color: var(--accent);
}

@media (max-width: 900px) {
  .intro-grid,
  .problem,
  .conceptions,
  .plan-items {
    grid-template-columns: 1fr;
  }
}
</style>
