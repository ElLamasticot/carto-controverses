<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { dive, onDive, scrollToId, zoneFor, formatMeters } from '../composables/useDepth'
import { sections } from '../data/content'

const links = sections.filter((s) => s.id !== 'surface' && s.id !== 'callon')
const open = ref(false)
const linkEls = ref({})
const indicator = ref({ left: 0, width: 0, visible: false })
const navList = ref(null)

const activeLink = computed(() => {
  // « callon » est rattaché à la carte dans le menu
  const id = dive.active === 'callon' ? 'carte' : dive.active
  return links.find((l) => l.id === id)?.id || null
})

function moveIndicator() {
  const el = linkEls.value[activeLink.value]
  if (!el || !navList.value) {
    indicator.value.visible = false
    return
  }
  const parent = navList.value.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  indicator.value = { left: r.left - parent.left, width: r.width, visible: true }
}

watch(activeLink, () => nextTick(moveIndicator))
onMounted(() => {
  window.addEventListener('resize', moveIndicator)
  setTimeout(moveIndicator, 300)
})
onBeforeUnmount(() => window.removeEventListener('resize', moveIndicator))

function go(id) {
  open.value = false
  scrollToId(id)
}

watch(open, (v) => document.documentElement.classList.toggle('no-scroll', v))
const fmt = formatMeters

// barre de progression et profondeur mobile : écriture directe, sans re-rendu Vue
const progressEl = ref(null)
const depthEl = ref(null)
let lastDepth = ''
let off
onMounted(() => {
  off = onDive(({ depth, progress }) => {
    progressEl.value.style.transform = `scaleX(${progress})`
    const d = fmt(depth) + '\u00a0m'
    if (d !== lastDepth) {
      depthEl.value.textContent = d
      lastDepth = d
    }
  })
})
onBeforeUnmount(() => off?.())
</script>

<template>
  <header class="nav" :class="{ 'is-solid': dive.scrolled || open }">
    <div class="nav-inner">
      <button class="brand" @click="go('surface')" aria-label="Retour à la surface">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <defs>
            <radialGradient id="nod" cx="35%" cy="30%" r="70%">
              <stop offset="0" stop-color="#9ff7ea" />
              <stop offset="0.55" stop-color="#2aa79a" />
              <stop offset="1" stop-color="#0b3a40" />
            </radialGradient>
          </defs>
          <path d="M16 3c6 0 12 4 12 11s-5 15-12 15S4 22 4 15 9 3 16 3z" fill="url(#nod)" />
          <circle cx="12" cy="11" r="2" fill="rgba(255,255,255,.35)" />
        </svg>
        <span class="brand-text">Grands fonds <em>·</em> Polynésie</span>
      </button>

      <nav class="links" aria-label="Sections">
        <ul ref="navList">
          <li v-for="l in links" :key="l.id">
            <a
              :ref="(el) => (linkEls[l.id] = el)"
              :href="'#' + l.id"
              :class="{ 'is-active': activeLink === l.id }"
              @click.prevent="go(l.id)"
              >{{ l.short }}</a
            >
          </li>
          <span
            class="link-indicator"
            :style="{ transform: `translateX(${indicator.left}px)`, width: indicator.width + 'px', opacity: indicator.visible ? 1 : 0 }"
          ></span>
        </ul>
      </nav>

      <span class="mobile-depth" ref="depthEl">0&nbsp;m</span>
      <button class="burger" :class="{ 'is-open': open }" @click="open = !open" :aria-expanded="open" aria-label="Menu">
        <span></span><span></span>
      </button>
    </div>
    <div class="progress" ref="progressEl"></div>

    <Transition name="menu">
      <div v-if="open" class="menu">
        <ul>
          <li v-for="(s, i) in sections" :key="s.id" :style="{ '--i': i }">
            <button @click="go(s.id)" :class="{ 'is-active': dive.active === s.id }">
              <span class="menu-label">{{ s.label }}</span>
              <span class="menu-depth">{{ fmt(s.depth) }} m · {{ zoneFor(s.depth).name.replace('Zone ', '') }}</span>
            </button>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 60;
  height: var(--nav-h);
  transition: background 0.5s var(--ease), border-color 0.5s var(--ease);
  border-bottom: 1px solid transparent;
}
.nav.is-solid {
  background: rgba(3, 16, 27, 0.92);
  border-bottom-color: var(--line);
}
.nav-inner {
  height: 100%;
  width: min(1400px, calc(100% - 40px));
  margin-inline: auto;
  display: flex;
  align-items: center;
  gap: 24px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 0;
  background: none;
  padding: 0;
  font-family: var(--serif);
  font-size: 1.05rem;
  white-space: nowrap;
}
.brand svg {
  transition: transform 0.6s var(--ease);
}
.brand:hover svg {
  transform: rotate(-18deg) scale(1.08);
}
.brand em {
  color: var(--accent);
  font-style: normal;
}
.links {
  margin-left: auto;
}
.links ul {
  position: relative;
  display: flex;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.links a {
  display: block;
  padding: 8px 12px;
  border-radius: 999px;
  color: var(--ink-soft);
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 500;
  transition: color 0.3s var(--ease), background 0.3s var(--ease);
}
.links a:hover {
  color: var(--ink);
  background: rgba(255, 255, 255, 0.06);
}
.links a.is-active {
  color: var(--ink);
}
.link-indicator {
  position: absolute;
  left: 0;
  bottom: -2px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  box-shadow: var(--glow);
  transition: transform 0.5s var(--ease), width 0.5s var(--ease), opacity 0.3s;
  pointer-events: none;
}
.progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  transform-origin: left;
  transform: scaleX(0);
  background: linear-gradient(90deg, var(--accent), var(--c-jur));
  opacity: 0.7;
  will-change: transform;
}
.burger,
.mobile-depth {
  display: none;
}

@media (max-width: 1100px) {
  .links {
    display: none;
  }
  .mobile-depth {
    display: block;
    margin-left: auto;
    font-variant-numeric: tabular-nums;
    font-size: 0.85rem;
    color: var(--ink);
    text-shadow: 0 0 12px rgba(95, 240, 216, 0.6);
  }
  .burger {
    display: grid;
    place-content: center;
    gap: 6px;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    background: rgba(255, 255, 255, 0.04);
  }
  .burger span {
    display: block;
    width: 18px;
    height: 1.5px;
    background: var(--ink);
    transition: transform 0.4s var(--ease);
  }
  .burger.is-open span:first-child {
    transform: translateY(3.75px) rotate(45deg);
  }
  .burger.is-open span:last-child {
    transform: translateY(-3.75px) rotate(-45deg);
  }
}
@media (max-width: 420px) {
  .brand-text {
    display: none;
  }
}

.menu {
  position: fixed;
  inset: var(--nav-h) 0 0 0;
  background: rgb(2, 12, 20);
  overflow-y: auto;
  padding: 24px 24px 48px;
}
.menu ul {
  list-style: none;
  margin: 0 auto;
  padding: 0;
  max-width: 560px;
}
.menu li {
  border-bottom: 1px solid var(--line);
  transition: opacity 0.45s var(--ease), transform 0.5s var(--ease);
  transition-delay: calc(var(--i) * 35ms);
}
.menu button {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 16px 4px;
  border: 0;
  background: none;
  text-align: left;
}
.menu-label {
  font-family: var(--serif);
  font-size: 1.35rem;
}
.menu button.is-active .menu-label {
  color: var(--accent);
}
.menu-depth {
  font-size: 0.75rem;
  color: var(--ink-mute);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.35s var(--ease);
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
.menu-enter-from li {
  opacity: 0;
  transform: translateY(16px);
}
</style>
