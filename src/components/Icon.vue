<script setup>
// Petites icônes linéaires (dessinées à la main, 24×24).
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 24 } })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'globe'">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" />
    </template>
    <template v-else-if="name === 'flag'">
      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
    </template>
    <template v-else-if="name === 'leaf'">
      <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15zM5 19l7-7" />
    </template>
    <template v-else-if="name === 'id'">
      <rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2.2" /><path d="M5.8 16c.7-1.5 1.9-2.3 3.2-2.3s2.5.8 3.2 2.3M15 10h3M15 13h3" />
    </template>
    <template v-else-if="name === 'eye'">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" />
    </template>
    <template v-else-if="name === 'quote'">
      <path d="M9.5 7H6a2 2 0 0 0-2 2v3h4v4H4M20 7h-3.5a2 2 0 0 0-2 2v3h4v4h-4" />
    </template>
    <template v-else-if="name === 'shield'">
      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" />
    </template>
    <template v-else-if="name === 'tool'">
      <path d="M14.5 6.5a4 4 0 0 0-5.4 5.2L3.5 17.3 6.7 20.5l5.6-5.6a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.3-.6-.6-2.3 2.5-2.7z" />
    </template>
    <template v-else-if="name === 'pulse'">
      <path d="M3 12h4l2-5 4 10 2-5h6" />
    </template>
    <template v-else-if="name === 'nodule'">
      <path d="M12 4c4.5 0 8 2.7 8 7.5S16.5 20 11.5 20 4 16.7 4 12.3 7.5 4 12 4z" /><circle cx="9.5" cy="10" r="1" /><circle cx="14" cy="13.5" r="1.4" /><circle cx="10.5" cy="15" r=".7" />
    </template>
    <template v-else-if="name === 'machine'">
      <rect x="3" y="11" width="18" height="6" rx="1.5" /><path d="M7 11V8h8l2 3M3 17l-1 3h20l-1-3M12 8V4" />
    </template>
    <template v-else-if="name === 'place'">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
    </template>
    <template v-else-if="name === 'fish'">
      <path d="M3 12c3-4 7-5.5 10-5.5S19 9 21 12c-2 3-5 5.5-8 5.5S6 16 3 12zM3 12l-1.5-3M3 12l-1.5 3" /><circle cx="16" cy="11" r=".8" />
    </template>
    <template v-else-if="name === 'rule'">
      <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 12h6M10 15h6M10 18h4" />
    </template>
    <template v-else-if="name === 'data'">
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /><path d="M14 9l2 3 3-5" />
    </template>
    <template v-else-if="name === 'arrow'">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </template>
    <template v-else-if="name === 'external'">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </template>
    <template v-else-if="name === 'close'">
      <path d="M6 6l12 12M18 6 6 18" />
    </template>
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" />
    </template>
    <template v-else-if="name === 'spark'">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
    </template>
    <template v-else-if="name === 'check'">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </template>
    <template v-else-if="name === 'minus'">
      <path d="M6 12h12" />
    </template>
    <template v-else-if="name === 'chevron-left'">
      <path d="M15 5l-7 7 7 7" />
    </template>
    <template v-else-if="name === 'chevron-right'">
      <path d="M9 5l7 7-7 7" />
    </template>
    <template v-else-if="name === 'up'">
      <path d="M12 20V5M6 11l6-6 6 6" />
    </template>
  </svg>
</template>
