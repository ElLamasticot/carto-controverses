<script setup>
import { computed } from 'vue'
import { meta } from '../../data/content'
import { config } from '../../config'
import { scrollToId } from '../../composables/useDepth'

const words = computed(() => meta.title.split(' '))
</script>

<template>
  <section id="surface" class="hero">
    <div class="hero-sky" aria-hidden="true">
      <div class="sun"></div>
      <div class="rays">
        <span v-for="i in 7" :key="i" :style="{ '--i': i }"></span>
      </div>
      <!-- vagues : l'animation porte sur le <svg> lui-même → composée par le GPU -->
      <svg class="waves w1" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 60 Q 180 20 360 60 T 720 60 T 1080 60 T 1440 60 T 1800 60 T 2160 60 T 2520 60 T 2880 60 V0 H0 Z" />
      </svg>
      <svg class="waves w2" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 70 Q 240 30 480 70 T 960 70 T 1440 70 T 1920 70 T 2400 70 T 2880 70 V0 H0 Z" />
      </svg>
      <div class="caustics"></div>
    </div>

    <div class="container hero-inner">
      <p class="hero-kicker">{{ meta.kicker }}</p>
      <h1 class="hero-title" :aria-label="meta.title">
        <span v-for="(w, i) in words" :key="i" class="word" :style="{ '--i': i }" aria-hidden="true">
          <span>{{ w }}</span>
        </span>
      </h1>
      <p class="hero-sub">{{ meta.subtitle }}</p>

      <figure class="hero-problem">
        <span class="hero-problem-label">Problématique</span>
        <blockquote>{{ meta.problematique }}</blockquote>
      </figure>

      <div class="hero-actions">
        <button class="btn btn-primary" @click="scrollToId('introduction')">
          Commencer la plongée
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 2v11M3 8.5 8 13.5 13 8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <button class="btn" @click="scrollToId('carte')">Voir la carte des acteurs</button>
      </div>

      <div class="hero-meta">
        <p class="hero-authors">
          <template v-for="(a, i) in config.auteurs" :key="a">
            <span class="name">{{ a }}</span><span v-if="i < config.auteurs.length - 1" class="sep" aria-hidden="true"> · </span>
          </template>
        </p>
        <p class="hero-course">{{ [config.promotion, config.ecole, config.module].filter(Boolean).join(' · ') }}</p>
      </div>
    </div>

    <button class="scroll-cue" @click="scrollToId('introduction')" aria-label="Descendre">
      <span>0 m · Surface</span>
      <i></i>
    </button>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-h) + 40px) 0 120px;
  overflow: hidden;
}
.hero-sky {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(120% 70% at 50% -10%, rgba(160, 245, 255, 0.55), rgba(40, 170, 200, 0.18) 45%, transparent 75%);
}
.sun {
  position: absolute;
  top: -22vh;
  left: 15vw;
  width: 70vw;
  height: 44vh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255, 255, 240, 0.5), rgba(180, 250, 255, 0.12) 60%, transparent);
  animation: breathe 8s ease-in-out infinite;
  will-change: transform, opacity;
}
.rays {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.rays span {
  position: absolute;
  top: -10%;
  left: calc(8% + var(--i) * 12%);
  width: calc(56px + var(--i) * 9px);
  height: 120%;
  /* bords adoucis par dégradé plutôt que par un filtre de flou */
  background: linear-gradient(90deg, transparent, rgba(220, 255, 255, 0.2) 50%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 75%);
  mask-image: linear-gradient(to bottom, #000, transparent 75%);
  transform-origin: top center;
  transform: rotate(calc(-18deg + var(--i) * 5deg));
  animation: ray calc(6s + var(--i) * 0.9s) ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * -1.3s);
  will-change: transform, opacity;
}
.waves {
  position: absolute;
  top: 0;
  left: 0;
  width: 200%;
  height: 80px;
  animation: drift 14s linear infinite;
  will-change: transform;
}
.waves path {
  fill: rgba(200, 250, 255, 0.12);
}
.waves.w2 {
  animation-duration: 22s;
  animation-direction: reverse;
}
.waves.w2 path {
  fill: rgba(200, 250, 255, 0.08);
}
/* reflets : la couche est plus grande que l'écran et glisse par transform
   (animer background-position repeindrait toute la zone à chaque image) */
.caustics {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(100% + 240px);
  height: 60%;
  opacity: 0.25;
  background-image: radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.2) 0 2px, transparent 3px),
    radial-gradient(circle at 70% 20%, rgba(255, 255, 255, 0.18) 0 1.5px, transparent 3px),
    radial-gradient(circle at 40% 60%, rgba(255, 255, 255, 0.14) 0 1px, transparent 2px);
  background-size: 240px 140px, 240px 200px, 120px 110px;
  -webkit-mask-image: linear-gradient(black, transparent);
  mask-image: linear-gradient(black, transparent);
  animation: shimmer 18s linear infinite;
  will-change: transform;
}

.hero-inner {
  position: relative;
  z-index: 2;
}
.hero-kicker {
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(240, 255, 255, 0.85);
  font-weight: 600;
  margin-bottom: 28px;
  animation: fadeUp 1s var(--ease) 0.1s both;
}
.hero-title {
  font-size: clamp(2.7rem, 7.4vw, 6.4rem);
  line-height: 1.02;
  max-width: 14ch;
  font-weight: 400;
  letter-spacing: -0.025em;
  margin-bottom: 26px;
}
.word {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  /* La zone de découpe (utile pour l'apparition des mots) est élargie
     pour ne pas couper les débordements de l'italique : le « ? » final
     et les jambages comme celui du « f ». Les marges négatives
     compensent, l'espacement des mots reste identique. */
  padding: 0.06em 0.3em 0.34em 0.16em;
  margin: -0.06em calc(0.24em - 0.3em) -0.34em -0.16em;
}
.word span {
  display: inline-block;
  animation: wordUp 1.1s var(--ease) both;
  animation-delay: calc(0.25s + var(--i) * 0.07s);
}
.word:nth-last-child(-n + 4) span {
  font-style: italic;
  color: #b6fff3;
}
.hero-sub {
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  color: var(--ink-soft);
  max-width: 46ch;
  animation: fadeUp 1s var(--ease) 0.9s both;
}
.hero-problem {
  margin: 40px 0 0;
  padding: 22px 26px;
  max-width: 760px;
  border-left: 2px solid var(--accent);
  background: linear-gradient(90deg, rgba(4, 30, 46, 0.55), rgba(4, 30, 46, 0));
  border-radius: 0 14px 14px 0;
  animation: fadeUp 1s var(--ease) 1.1s both;
}
.hero-problem-label {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
  margin-bottom: 8px;
}
.hero-problem blockquote {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(1.1rem, 1.8vw, 1.35rem);
  line-height: 1.45;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 38px;
  animation: fadeUp 1s var(--ease) 1.3s both;
}
.hero-meta {
  margin-top: 40px;
  display: grid;
  gap: 4px;
  font-size: 0.85rem;
  color: var(--ink-mute);
  animation: fadeUp 1s var(--ease) 1.5s both;
}
.hero-meta p {
  margin: 0;
}
.hero-authors {
  color: var(--ink-soft);
}
.hero-authors .name {
  white-space: nowrap;
}
.hero-authors .sep {
  color: var(--ink-mute);
}
.scroll-cue {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 10px;
  border: 0;
  background: none;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
  animation: fadeUp 1s var(--ease) 1.8s both;
}
.scroll-cue i {
  width: 1px;
  height: 44px;
  background: linear-gradient(var(--accent), transparent);
  animation: cue 2.2s var(--ease) infinite;
  transform-origin: top;
}

@media (max-width: 560px) {
  .hero-kicker {
    letter-spacing: 0.1em;
    font-size: 0.72rem;
  }
  .hero-problem {
    padding: 18px 20px;
  }
}
@keyframes wordUp {
  from {
    transform: translateY(140%) rotate(4deg);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes drift {
  to {
    transform: translateX(-50%);
  }
}
@keyframes ray {
  from {
    opacity: 0.35;
    transform: rotate(calc(-18deg + var(--i) * 5deg)) translateX(-20px);
  }
  to {
    opacity: 1;
    transform: rotate(calc(-14deg + var(--i) * 5deg)) translateX(20px);
  }
}
@keyframes breathe {
  50% {
    opacity: 0.7;
    transform: scale(1.06);
  }
}
@keyframes shimmer {
  to {
    transform: translate3d(-240px, 0, 0);
  }
}
@keyframes cue {
  0% {
    transform: scaleY(0);
    opacity: 1;
  }
  60% {
    transform: scaleY(1);
    opacity: 1;
  }
  100% {
    transform: scaleY(1);
    opacity: 0;
  }
}
</style>
