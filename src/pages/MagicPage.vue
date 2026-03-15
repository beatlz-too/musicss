<template>
  <div class="page">
    <h1>Magic</h1>
    <p>Wrap anything in <code>&lt;magic /&gt;</code> and pass a config to attach sound and color effects to any DOM event.</p>

    <div class="demo-row mt-2">
      <magic
        v-for="demo in magicDemos"
        :key="demo.label"
        :config="demo.config"
        class="demo-wrapper"
      >
        <div class="demo-box">
          <span class="demo-label">{{ demo.label }}</span>
          <code class="demo-code">{{ demo.description }}</code>
        </div>
      </magic>
    </div>

    <div class="music-box-section mt-4">
      <h2>Music Box</h2>
      <p class="music-box-section__hint">Gymnopedie No.1 — Erik Satie &nbsp;·&nbsp; scroll right to play &nbsp;·&nbsp; click any cell to toggle</p>

      <music-box class="mt-2" :score="score" :color="ColorPalette.Primary" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Magic from '@/components/Magic.vue'
import MusicBox from '@/components/MusicBox.vue'
import type { MagicConfig } from '@/utils/magic'
import { SoundFX, ColorFX } from '@/utils/presets'
import type { ChimeSettings } from '@/composables/useChime'
import { delay, reverb } from '@/utils/chime-fx'
import { NOTES, getOctave } from '@/utils/notes'
import { ColorPalette } from '@/config'

// ── Event demos ────────────────────────────────────────────────────────────

const magicDemos: { label: string; description: string; config: MagicConfig }[] = [
  {
    label: 'Hover — magic sound',
    description: 'mouseenter + soundFX: magic',
    config: { event: 'mouseenter', soundFX: SoundFX.magic },
  },
  {
    label: 'Hover — rainbow border',
    description: 'mouseenter + colorFX: rainbow',
    config: { event: 'mouseenter', colorFX: ColorFX.rainbow },
  },
  {
    label: 'Click — chime',
    description: 'click + soundFX: chime',
    config: { event: 'click', soundFX: SoundFX.chime },
  },
  {
    label: 'Click — full magic',
    description: 'click + soundFX: magic + colorFX: rainbow',
    config: { event: 'click', soundFX: SoundFX.magic, colorFX: ColorFX.rainbow },
  },
]

// ── Music box score ────────────────────────────────────────────────────────

// Gymnopedie No.1 opening theme — D major, descending then ascending
const gymnopedie: number[] = [
  getOctave({ note: NOTES.E,  octave: 2 }),
  getOctave({ note: NOTES.D,  octave: 2 }),
  getOctave({ note: NOTES.B,  octave: 1 }),
  getOctave({ note: NOTES.A,  octave: 1 }),
  getOctave({ note: NOTES.G,  octave: 1 }),
  getOctave({ note: NOTES.Fs, octave: 1 }),
  getOctave({ note: NOTES.E,  octave: 1 }),
  getOctave({ note: NOTES.D,  octave: 1 }),
  NOTES.B,
  NOTES.A,
  NOTES.G,
  getOctave({ note: NOTES.Fs, octave: 1 }),
  getOctave({ note: NOTES.G,  octave: 1 }),
  getOctave({ note: NOTES.A,  octave: 1 }),
  getOctave({ note: NOTES.B,  octave: 1 }),
  getOctave({ note: NOTES.Cs, octave: 2 }),
  getOctave({ note: NOTES.D,  octave: 2 }),
]

const score: (ChimeSettings | null)[] = gymnopedie.map(note => ({
  note,
  duration: 2.2,
  attack:   0.05,
  level:    0.15,
  fx: [
    delay({ time: 0.5,  feedback: 0.15, level: 0.1  }),
    reverb({ size: 2.5, level: 0.28 }),
  ],
}))
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

/* ── Event demos ───────────────────────────────────────────────────────── */

.demo-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.demo-wrapper {
  --magic-bg: var(--color-dark);
  flex: 1;
  min-width: 12rem;
}

.demo-box {
  background: var(--color-dark);
  color: var(--color-light);
  border-radius: 0.25rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  cursor: pointer;
  height: 100%;
  box-sizing: border-box;
  min-height: 6rem;
}

.demo-label {
  font-family: var(--font-special);
  font-size: 1.1rem;
  color: var(--color-primary);
}

.demo-code {
  font-family: var(--font-main);
  font-size: 0.7rem;
  color: var(--color-secondary);
}

/* ── Music box section ──────────────────────────────────────────────────── */

.music-box-section {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 2rem;
}

h2 {
  font-family: var(--font-special);
  font-size: 1.5rem;
  color: var(--color-light);
  font-weight: 400;
  margin: 0;
}

.music-box-section__hint {
  font-size: 0.72rem;
  color: var(--color-secondary);
  margin: 0.35rem 0 0;
  letter-spacing: 0.03em;
}
</style>
