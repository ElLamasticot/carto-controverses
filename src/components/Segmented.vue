<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  options: { type: Array, required: true }, // [{ value, label }]
  modelValue: { required: true },
  label: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)
const btns = ref([])
const ind = ref({ left: 5, width: 0 })

function measure() {
  const i = props.options.findIndex((o) => o.value === props.modelValue)
  const b = btns.value[i]
  if (!b) return
  ind.value = { left: b.offsetLeft, width: b.offsetWidth }
}

watch(() => props.modelValue, () => nextTick(measure))
let ro
onMounted(() => {
  measure()
  ro = new ResizeObserver(measure)
  ro.observe(root.value)
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => ro?.disconnect())

function onKey(e, i) {
  const n = props.options.length
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    const j = (i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n
    emit('update:modelValue', props.options[j].value)
    nextTick(() => btns.value[j]?.focus())
  }
}
</script>

<template>
  <div ref="root" class="segmented" role="tablist" :aria-label="label">
    <span class="seg-indicator" :style="{ left: ind.left + 'px', width: ind.width + 'px' }"></span>
    <button
      v-for="(o, i) in options"
      :key="o.value"
      :ref="(el) => (btns[i] = el)"
      role="tab"
      :aria-selected="o.value === modelValue"
      :tabindex="o.value === modelValue ? 0 : -1"
      :class="{ 'is-active': o.value === modelValue }"
      @click="emit('update:modelValue', o.value)"
      @keydown="onKey($event, i)"
    >
      {{ o.label }}
    </button>
  </div>
</template>
