<script setup>
defineProps({
  num: { type: String, default: '' },
  kicker: { type: String, default: '' },
  title: { type: String, required: true },
  depth: { type: String, default: '' }
})
</script>

<template>
  <header class="shead">
    <div class="shead-top" v-reveal>
      <span v-if="num" class="shead-num">{{ num }}</span>
      <span class="eyebrow">{{ kicker }}</span>
      <span v-if="depth" class="shead-depth">{{ depth }}</span>
    </div>
    <h2 class="shead-title" v-reveal="80">{{ title }}</h2>
    <div class="shead-lead" v-reveal="160"><slot /></div>
  </header>
</template>

<style scoped>
.shead {
  margin-bottom: clamp(40px, 6vh, 64px);
}
.shead-top {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.shead-num {
  display: grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  padding: 0 10px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  font-family: var(--serif);
  font-size: 1.1rem;
  color: var(--accent);
  box-shadow: inset 0 0 18px rgba(95, 240, 216, 0.12);
}
.shead-depth {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--ink-mute);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}
.shead-title {
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  max-width: 18ch;
  margin-bottom: 22px;
}
.shead-lead :deep(p) {
  font-size: clamp(1.05rem, 1.5vw, 1.2rem);
  color: var(--ink-soft);
  max-width: 68ch;
}
</style>
