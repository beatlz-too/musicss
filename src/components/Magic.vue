<template>
  <div
    class="magic-wrapper"
    :class="activeColorClass"
    @[config.event]="trigger"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { type MagicConfig, SOUND_FX, COLOR_FX, COLOR_FX_DURATION_MS } from '@/utils/magic'

const props = defineProps<{ config: MagicConfig }>()

const isColorActive = ref(false)

const activeColorClass = computed(() => {
  const fx = props.config.colorFX
  if (!isColorActive.value || !fx || typeof fx === 'function') return ''
  return COLOR_FX[fx]
})

function trigger() {
  runSoundFX()
  runColorFX()
}

function runSoundFX() {
  const fx = props.config.soundFX
  if (!fx) return
  typeof fx === 'function' ? fx() : SOUND_FX[fx]()
}

function runColorFX() {
  const fx = props.config.colorFX
  if (!fx) return

  if (typeof fx === 'function') {
    fx()
    return
  }

  isColorActive.value = true
  setTimeout(() => { isColorActive.value = false }, COLOR_FX_DURATION_MS)
}
</script>

<style scoped>
/*
  Always display: block with a reserved border so the space is permanently
  accounted for. Activating the rainbow only repaints the border — no layout
  shift, no double border with whatever is inside.

  --magic-border-color : override border color (default: --color-light)
  --magic-bg           : must match the background behind the content so the
                         gradient border fill is invisible (default: --color-background)
*/
.magic-wrapper {
  display: block;
  border: 0.25rem solid var(--magic-border-color, var(--color-light));
  border-radius: 0.5rem;
  box-sizing: border-box;
}

.magic-wrapper.magic-rainbow {
  background-image:
    linear-gradient(var(--magic-bg, var(--color-background)), var(--magic-bg, var(--color-background))),
    linear-gradient(90deg, #b574f2, #119da4, #b5f44a, #f4d35e, #ca054d, #b574f2, #119da4);
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  background-size: auto, 300% 100%;
  animation: magic-rainbow-border 1.5s ease-out forwards;
}

@keyframes magic-rainbow-border {
  0%   { background-position: 0 0, 0% 0%; }
  100% { background-position: 0 0, 100% 0%; }
}
</style>
