<script setup>
import { ref, computed } from 'vue'
import { glossaire, bibliographie, refId } from '../../data/annexes'
import Icon from '../Icon.vue'

const q = ref('')
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const terms = computed(() => {
  const n = norm(q.value.trim())
  if (!n) return glossaire
  return glossaire.filter((g) => norm(g.term + ' ' + g.def).includes(n))
})
const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
</script>

<template>
  <section id="annexes" class="section annexes">
    <div class="container">
      <div class="a-head">
        <span class="eyebrow" v-reveal>Annexe · Le fond</span>
        <h2 class="a-title" v-reveal="80">Glossaire : nos mots pour ce dossier</h2>
        <p class="b-note g-note" v-reveal="120">Définitions rédigées par le groupe, appliquées à la controverse des grands fonds polynésiens.</p>
      </div>

      <label class="search" v-reveal>
        <Icon name="search" :size="18" />
        <input v-model="q" type="search" placeholder="Rechercher un terme (ZEE, moratoire, cadrage…)" />
        <Transition name="fade">
          <span v-if="q" class="search-count">{{ terms.length }} résultat{{ terms.length > 1 ? 's' : '' }}</span>
        </Transition>
      </label>

      <TransitionGroup name="list" tag="dl" class="glossary">
        <div v-for="g in terms" :key="g.term" class="g-item">
          <dt>{{ g.term }}</dt>
          <dd>{{ g.def }}</dd>
        </div>
      </TransitionGroup>
      <Transition name="fade">
        <p v-if="!terms.length" class="empty">Aucun terme ne correspond à « {{ q }} ».</p>
      </Transition>

      <div class="sub">
        <h2 class="a-title" v-reveal>Bibliographie</h2>
        <p class="b-note" v-reveal>
          Ordre alphabétique, format auteur-date. Les références entre parenthèses dans le texte renvoient ici.
        </p>
        <ol class="biblio">
          <li v-for="r in bibliographie" :key="r.key" :id="refId(r.key)" class="ref">
            <span class="ref-key">{{ r.authors }}, {{ r.year }}.</span>
            <span class="ref-body">
              <template v-if="r.title">{{ r.title }}<template v-if="r.source || r.details">, </template></template>
              <em v-if="r.source">{{ r.source }}</em><template v-if="r.source && r.details">, </template>{{ r.details }}
            </span>
            <a v-if="r.url" :href="r.url" target="_blank" rel="noopener" class="ref-link">
              {{ host(r.url) }} <Icon name="external" :size="13" />
            </a>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.a-title {
  font-size: clamp(2rem, 4vw, 3rem);
  margin: 14px 0 26px;
}
.search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 560px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.04);
  color: var(--ink-mute);
  transition: border-color 0.3s, box-shadow 0.3s;
  margin-bottom: 26px;
}
.search:focus-within {
  border-color: var(--accent);
  box-shadow: var(--glow);
}
.search input {
  flex: 1;
  padding: 14px 0;
  border: 0;
  background: none;
  color: var(--ink);
  font: inherit;
  font-size: 0.95rem;
  outline: none;
}
.search input::placeholder {
  color: var(--ink-mute);
}
.search-count {
  font-size: 0.78rem;
  white-space: nowrap;
}
.glossary {
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 12px;
  margin: 0;
}
.g-item {
  padding: 18px 20px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.025);
  transition: border-color 0.3s, background 0.3s;
}
.g-item:hover {
  border-color: rgba(95, 240, 216, 0.4);
  background: rgba(95, 240, 216, 0.05);
}
.g-item dt {
  font-family: var(--serif);
  font-size: 1.15rem;
  color: var(--accent);
  margin-bottom: 4px;
}
.g-item dd {
  margin: 0;
  font-size: 0.92rem;
  color: var(--ink-soft);
}
.empty {
  color: var(--ink-mute);
}
.b-note {
  color: var(--ink-mute);
  margin-top: -12px;
  margin-bottom: 24px;
}
.biblio {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2px;
}
.ref {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 16px;
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 0.93rem;
  color: var(--ink-soft);
  border-bottom: 1px solid var(--line);
  scroll-margin-top: calc(var(--nav-h) + 80px);
  transition: background 0.3s;
}
.ref:hover {
  background: rgba(255, 255, 255, 0.03);
}
.ref-key {
  grid-column: 1;
  font-weight: 600;
  color: var(--ink);
}
.ref-body {
  grid-column: 1;
}
.ref-link {
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  color: var(--ink-mute);
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.3s, color 0.3s;
}
.ref-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}
@media (max-width: 640px) {
  .ref {
    grid-template-columns: 1fr;
  }
  .ref-link {
    grid-column: 1;
    grid-row: auto;
    justify-self: start;
    margin-top: 6px;
  }
}
</style>
