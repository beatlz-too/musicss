<template>
  <button
    class="mu-button"
    :class="{ 'is-rainbow': isRainbow, 'is-dark': isDark }"
    :style="style"
    @click="onClick"
  >
    <span class="mu-button__label"><slot /></span>
  </button>
</template>

<script lang="ts" setup>
import { ColorPalette, Sizes } from '@/config'
import { computed, ref } from 'vue'
import { useChime } from '@/composables/useChime'
import { delay } from '@/utils/chime-fx'
import { Scale } from '@/utils/scale'
import { getOctave } from '@/utils/notes'

const props = withDefaults(defineProps<{ color?: ColorPalette; size?: Sizes }>(), {
  color: ColorPalette.Primary,
  size: Sizes.LG,
})

const CHIME_DURATION_MS = 1500 // covers dry note + delay echo tail

const { create } = useChime()
const isRainbow = ref(false)

// Each color maps to a scale degree, played at octave +1 (LG) or +2 (SM)
const noteMap: Record<string, number> = {
  [ColorPalette.Primary]:   Scale[1], // B
  [ColorPalette.Dark]:      Scale[2], // C#
  [ColorPalette.Light]:     Scale[3], // D#
  [ColorPalette.Secondary]: Scale[4], // F  (Lydian #4)
  [ColorPalette.Success]:   Scale[5], // F#
  [ColorPalette.Danger]:    Scale[6], // G#
  [ColorPalette.Warning]:   Scale[7], // A#
}

const base   = noteMap[props.color] ?? Scale[1]
const octave = props.size === Sizes.SM ? 2 : 1

// Preloaded — AudioContext and FX nodes are built lazily on first click.
const playChime = create({
  note: getOctave({ note: base, octave }),
  fx:   [delay({ time: 0.375, feedback: 0.22, level: 0.22 })],
})

function onClick() {
  playChime()
  isRainbow.value = true
  setTimeout(() => { isRainbow.value = false }, CHIME_DURATION_MS)
}

const lightColors = [ColorPalette.Light, ColorPalette.Success, ColorPalette.Secondary]

const fontColor = lightColors.includes(props.color) ? ColorPalette.Dark : ColorPalette.Light

const borderColor = props.color === ColorPalette.Dark ? ColorPalette.Light : props.color

const style = computed(() => {
  return {
    backgroundColor: props.color,
    color: fontColor,
    borderColor,
    borderWidth: props.color === ColorPalette.Dark ? '0.25rem' : 'none',
    borderStyle: props.color === ColorPalette.Dark ? 'solid' : 'none',
    height: props.size === Sizes.SM ? '2rem' : '3rem',
  }
})

const isDark = computed(() => props.color === ColorPalette.Dark)
</script>

<style scoped>
.mu-button {
  display: inline-block;
  border-radius: 0.5rem;
  border: none;
  font-weight: 400;
  font-family: var(--font-special);
  font-size: 1.25rem;
  z-index: 0;
  position: relative;
  height: 3rem;
  width: 100%;
  cursor: pointer;
}

.mu-button:hover {
  animation: vibrate 0.15s linear infinite;
}

.mu-button.is-rainbow .mu-button__label {
  animation: rainbow-text 1.5s ease-out forwards;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  background-image: linear-gradient(
    90deg,
    #b574f2,
    #119da4,
    #b5f44a,
    #f4d35e,
    #ca054d,
    #b574f2,
    #119da4
  );
  background-size: 300% 100%;
}

/* Gradient border for Dark button on click.
   Layer 1: solid dark fill clipped to padding-box (covers interior).
   Layer 2: rainbow gradient clipped to border-box (shows only in border area).
   border-color: transparent lets the background show through the border. */
.mu-button.is-dark.is-rainbow {
  border-color: transparent !important;
  background-image:
    linear-gradient(#16141c, #16141c),
    linear-gradient(90deg, #b574f2, #119da4, #b5f44a, #f4d35e, #ca054d, #b574f2, #119da4);
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  background-size:
    auto,
    300% 100%;
  animation: rainbow-border 1.5s ease-out forwards;
}

@keyframes rainbow-border {
  0% {
    background-position:
      0 0,
      0% 0%;
  }
  100% {
    background-position:
      0 0,
      100% 0%;
  }
}

@keyframes vibrate {
  0% {
    transform: translate(0, 0);
  }
  20% {
    transform: translate(-1px, 0.5px);
  }
  40% {
    transform: translate(1px, -0.5px);
  }
  60% {
    transform: translate(-0.5px, 1px);
  }
  80% {
    transform: translate(0.5px, -1px);
  }
  100% {
    transform: translate(0, 0);
  }
}

@keyframes rainbow-text {
  0% {
    background-position: 0% 0%;
    opacity: 1;
  }
  100% {
    background-position: 100% 0%;
    opacity: 0;
  }
}
</style>
