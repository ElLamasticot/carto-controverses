<script setup>
import { config } from '../config'
</script>

<template>
  <footer class="footer">
    <div class="container f-inner">
      <div>
        <p class="f-title">À qui appartiennent les grands fonds du Pacifique ?</p>
        <p class="f-sub">Rendu « bien commun » · Étude de controverse sociotechnique</p>
      </div>
      <dl class="f-meta">
        <div class="f-authors">
          <dt>Auteur·es<template v-if="config.promotion"> · {{ config.promotion }}</template></dt>
          <dd>
            <ul>
              <li v-for="a in config.auteurs" :key="a">{{ a }}</li>
            </ul>
          </dd>
        </div>
        <div><dt>Module</dt><dd>{{ config.module }} · {{ config.ecole }}</dd></div>
        <div><dt>Enseignant·es</dt><dd>{{ config.enseignants.join(', ') }}</dd></div>
        <div><dt>Remise</dt><dd>{{ config.dateRemise }}</dd></div>
      </dl>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  z-index: 2;
  padding: 56px 0 64px;
  border-top: 1px solid var(--line);
  background: rgba(1, 4, 8, 0.7);
}
.f-inner {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 32px;
}
.f-title {
  font-family: var(--serif);
  font-size: 1.3rem;
  margin: 0 0 6px;
}
.f-sub {
  color: var(--ink-mute);
  font-size: 0.9rem;
  margin: 0;
}
.f-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 24px;
  margin: 0;
}
.f-meta dt {
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-mute);
  margin-bottom: 2px;
}
.f-meta dd {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.f-authors {
  grid-row: span 2;
}
.f-authors ul {
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
  display: grid;
  gap: 3px;
}
.f-authors li {
  white-space: nowrap;
}
@media (max-width: 760px) {
  .f-inner,
  .f-meta {
    grid-template-columns: 1fr;
  }
}
</style>
