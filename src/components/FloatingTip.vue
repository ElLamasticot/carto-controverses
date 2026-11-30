<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { tip, hideTip } from '../composables/tooltip'

const el = ref(null)
const pos = ref({ left: 0, top: 0, below: false, arrow: 0 })

async function place() {
  await nextTick()
  if (!el.value) return
  const w = el.value.offsetWidth
  const h = el.value.offsetHeight
  const margin = 12
  let left = tip.x - w / 2
  left = Math.max(margin, Math.min(window.innerWidth - w - margin, left))
  const below = tip.top - h - 14 < margin
  const top = below ? tip.bottom + 12 : tip.top - h - 12
  pos.value = { left, top, below, arrow: tip.x - left }
}

watch(() => [tip.show, tip.x, tip.top, tip.title], () => tip.show && place())

const onScroll = () => tip.show && hideTip(0)
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Teleport to="body">
    <Transition name="tip">
      <div
        v-if="tip.show"
        ref="el"
        class="tip"
        role="tooltip"
        :class="{ below: pos.below }"
        :style="{ left: pos.left + 'px', top: pos.top + 'px', '--arrow': pos.arrow + 'px' }"
      >
        <span v-if="tip.kicker" class="tip-kicker">{{ tip.kicker }}</span>
        <strong v-if="tip.title" class="tip-title">{{ tip.title }}</strong>
        <span v-if="tip.body" class="tip-body">{{ tip.body }}</span>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tip {
  position: fixed;
  z-index: 200;
  width: max-content;
  max-width: min(320px, calc(100vw - 24px));
  padding: 12px 14px;
  border-radius: 12px;
  background: rgb(4, 20, 32);
  border: 1px solid var(--line-strong);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(95, 240, 216, 0.08);
  pointer-events: none;
  display: grid;
  gap: 3px;
  font-size: 0.86rem;
  line-height: 1.45;
}
.tip::after {
  content: '';
  position: absolute;
  left: var(--arrow);
  bottom: -6px;
  width: 10px;
  height: 10px;
  background: inherit;
  border-right: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
  transform: translateX(-50%) rotate(45deg);
}
.tip.below::after {
  top: -6px;
  bottom: auto;
  transform: translateX(-50%) rotate(225deg);
}
.tip-kicker {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 600;
}
.tip-title {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1rem;
}
.tip-body {
  color: var(--ink-soft);
}
.tip-enter-active,
.tip-leave-active {
  transition: opacity 0.2s var(--ease), transform 0.25s var(--ease);
}
.tip-enter-from,
.tip-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
.tip.below.tip-enter-from {
  transform: translateY(-6px);
}
</style>
