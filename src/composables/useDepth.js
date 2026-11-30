import { reactive } from 'vue'
import { sections, zones, MAX_DEPTH } from '../data/content'

// ─────────────────────────────────────────────────────────────
//  Suivi de la plongée.
//  Performance : les valeurs qui changent à chaque image (profondeur,
//  progression) ne passent PAS par la réactivité Vue. Elles sont
//  envoyées à des abonnés qui écrivent directement dans le DOM
//  (transform, opacity, textContent). Seuls les changements rares
//  (section active, zone, nav opaque) sont réactifs.
//  Les positions des sections sont mises en cache et recalculées
//  uniquement quand la mise en page change (resize, polices…).
// ─────────────────────────────────────────────────────────────

export const dive = reactive({
  active: sections[0].id,
  zone: zones[0].name,
  scrolled: false
})

const state = { depth: 0, progress: 0 }
const subscribers = new Set()

/** Valeurs courantes (lecture sans réactivité, pour les boucles d'animation). */
export const getDive = () => state

/** Abonne une fonction appelée à chaque image où la profondeur change. */
export function onDive(fn) {
  subscribers.add(fn)
  fn(state)
  return () => subscribers.delete(fn)
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export function zoneFor(depth) {
  return zones.find((z) => depth >= z.from && depth < z.to) || zones[zones.length - 1]
}

let tops = []
let maxScroll = 1
let vh = 800

function measure() {
  vh = window.innerHeight
  const y = window.scrollY
  maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
  tops = sections.map((s) => {
    const el = document.getElementById(s.id)
    return el ? el.getBoundingClientRect().top + y : Infinity
  })
  // la première section commence « au niveau de la sonde » : 0 m en haut de page
  tops[0] = Math.min(vh * 0.35, tops[1] - 1)
}

function update() {
  const scrollY = window.scrollY
  const progress = clamp(scrollY / maxScroll)

  const probe = scrollY + vh * 0.35
  let i = 0
  for (let k = 0; k < tops.length; k++) if (probe >= tops[k]) i = k
  const cur = sections[i]
  const next = sections[i + 1]
  let depth = cur.depth
  if (next && Number.isFinite(tops[i + 1])) {
    const t = clamp((probe - tops[i]) / Math.max(1, tops[i + 1] - tops[i]))
    depth = cur.depth + (next.depth - cur.depth) * t
  }
  if (scrollY >= maxScroll - 4) depth = MAX_DEPTH

  // changements rares → réactivité Vue (uniquement si la valeur change)
  if (dive.active !== cur.id) dive.active = cur.id
  const scrolled = scrollY > 40
  if (dive.scrolled !== scrolled) dive.scrolled = scrolled
  const zone = zoneFor(depth).name
  if (dive.zone !== zone) dive.zone = zone

  if (depth === state.depth && progress === state.progress) return
  state.depth = depth
  state.progress = progress
  for (const fn of subscribers) fn(state)
}

let started = false
export function startDepthTracking() {
  if (started) return
  started = true

  let ticking = false
  const schedule = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      ticking = false
      update()
    })
  }
  let measurePending = false
  const remeasure = () => {
    if (measurePending) return
    measurePending = true
    requestAnimationFrame(() => {
      measurePending = false
      measure()
      update()
    })
  }

  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', remeasure, { passive: true })
  // la hauteur de la page change (polices chargées, contenu déplié…)
  new ResizeObserver(remeasure).observe(document.body)
  document.fonts?.ready.then(remeasure)
  measure()
  update()
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export const formatMeters = (n) => Math.round(n).toLocaleString('fr-FR').replace(/ /g, ' ')
