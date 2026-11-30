<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { onDive, startDepthTracking } from './composables/useDepth'
import { MAX_DEPTH } from './data/content'

import TheNav from './components/TheNav.vue'
import DepthGauge from './components/DepthGauge.vue'
import MarineSnow from './components/MarineSnow.vue'
import FloatingTip from './components/FloatingTip.vue'
import ActorDrawer from './components/ActorDrawer.vue'
import TheFooter from './components/TheFooter.vue'

import HeroSection from './components/sections/HeroSection.vue'
import IntroSection from './components/sections/IntroSection.vue'
import DispositifSection from './components/sections/DispositifSection.vue'
import TimelineSection from './components/sections/TimelineSection.vue'
import EnjeuxSection from './components/sections/EnjeuxSection.vue'
import ActeursSection from './components/sections/ActeursSection.vue'
import CarteSection from './components/sections/CarteSection.vue'
import CallonSection from './components/sections/CallonSection.vue'
import ConclusionSection from './components/sections/ConclusionSection.vue'
import AnnexesSection from './components/sections/AnnexesSection.vue'

// Couleur de l'eau selon la profondeur : du lagon turquoise aux abysses.
// Écrite directement sur l'élément (pas de variable CSS globale, qui
// forcerait le navigateur à recalculer les styles de toute la page).
const stops = [
  [0, [15, 120, 145]],
  [0.04, [11, 93, 122]],
  [0.18, [8, 64, 94]],
  [0.42, [6, 42, 69]],
  [0.7, [4, 26, 46]],
  [1, [2, 8, 15]]
]
function oceanAt(t) {
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, ca] = stops[i]
    const [b, cb] = stops[i + 1]
    if (t <= b) {
      const k = (t - a) / (b - a)
      return ca.map((v, j) => Math.round(v + (cb[j] - v) * k))
    }
  }
  return stops[stops.length - 1][1]
}

const oceanEl = ref(null)
const lightEl = ref(null)
let lastColor = ''
let lastLight = -1
let off

// Les animations en boucle des sections hors écran sont mises en pause.
let io

onMounted(() => {
  startDepthTracking()
  off = onDive(({ depth }) => {
    const color = `rgb(${oceanAt(Math.min(1, depth / MAX_DEPTH)).join(',')})`
    if (color !== lastColor) {
      oceanEl.value.style.backgroundColor = color
      lastColor = color
    }
    const light = Math.round(Math.max(0, 1 - depth / 1400) * 100) / 100
    if (light !== lastLight) {
      lightEl.value.style.opacity = light
      lastLight = light
    }
  })

  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('is-off', !e.isIntersecting)
    },
    { rootMargin: '150px 0px' }
  )
  document.querySelectorAll('main > section').forEach((s) => io.observe(s))
})
onBeforeUnmount(() => {
  off?.()
  io?.disconnect()
})
</script>

<template>
  <div ref="oceanEl" class="ocean" aria-hidden="true"></div>
  <div ref="lightEl" class="ocean-light" aria-hidden="true"></div>
  <div class="ocean-vignette" aria-hidden="true"></div>
  <MarineSnow />
  <TheNav />
  <DepthGauge />

  <main class="main">
    <HeroSection />
    <IntroSection />
    <DispositifSection />
    <TimelineSection />
    <EnjeuxSection />
    <ActeursSection />
    <CarteSection />
    <CallonSection />
    <ConclusionSection />
    <AnnexesSection />
  </main>
  <TheFooter />

  <ActorDrawer />
  <FloatingTip />
</template>

<style>
.ocean,
.ocean-light,
.ocean-vignette {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.ocean {
  background-color: rgb(15, 120, 145);
}
.ocean-light {
  background: radial-gradient(120% 60% at 50% 0%, rgba(140, 240, 255, 0.35), transparent 70%);
  will-change: opacity;
}
.ocean-vignette {
  background: radial-gradient(130% 90% at 50% 40%, transparent 55%, rgba(0, 0, 0, 0.45));
}
/* sections hors écran : on fige leurs animations en boucle */
.is-off,
.is-off * {
  animation-play-state: paused !important;
}
.main {
  position: relative;
  z-index: 2;
  overflow-x: clip;
}
</style>
