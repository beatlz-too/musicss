<template>
  <div class="page">
    <h1>Music</h1>
    <mu-code-block :content="docs" />

    <div class="scale-notes mt-2">
      <div v-for="note in scale" :key="note.degree" class="note-card">
        <span class="note-card__degree">{{ note.degree }}</span>
        <span class="note-card__name">{{ note.name }}</span>
        <code class="note-card__freq">{{ note.freq }} Hz</code>
        <code class="note-card__desc">{{ note.desc }}</code>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import { useConfig } from '@/composables/useConfig'

const { scale } = useConfig()

const docs = computed(() => {
  const scaleBlock = scale
    .map(n => `  ${n.degree}: /* ${n.name} — ${n.desc} */`)
    .join('\n')
  return `
musicss.ui maps its sound effects to a 7-note diatonic scale. The default is
**B Lydian** — every black key on the piano, starting from B3, giving it that
characteristically shimmer-y, floaty feel.

\`\`\`typescript
// src/utils/scale.ts — generated, do not edit by hand
export const Scale = {
${scaleBlock}
} as const
\`\`\`

To switch to a different root or mode, run the \`scale\` script. It rewrites
\`scale.ts\` in place — every sound effect updates automatically.

\`\`\`bash
bun run scale <root> <mode>
\`\`\`

**Roots:** C  C#  Db  D  D#  Eb  E  F  F#  Gb  G  G#  Ab  A  A#  Bb  B

**Modes:** major  minor  dorian  phrygian  lydian  mixolydian  aeolian  locrian

\`\`\`bash
# Examples
bun run scale C major       # C Major  — C D E F G A B
bun run scale D dorian      # D Dorian — D E F G A B C
bun run scale F# mixolydian # F# Mixolydian
\`\`\`

All seven NOTES frequencies are anchored to octave 3 (A3 = 220 Hz, one octave below A440).
Use \`getOctave({ note, octave })\` to shift any note up or down in your own code.

\`\`\`typescript
import { Scale } from 'musicss-ui'
import { getOctave } from 'musicss-ui'

getOctave({ note: Scale[1], octave:  1 })  // root up one octave
getOctave({ note: Scale[1], octave: -1 })  // root down one octave
\`\`\`
`
})
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.scale-notes {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.note-card {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  background: var(--color-dark);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
  padding: 0.75rem;
  min-width: 7rem;
  flex: 1;
}

.note-card__degree {
  font-family: var(--font-special);
  font-size: 1.5rem;
  color: var(--color-primary);
  line-height: 1;
}

.note-card__name {
  font-family: var(--font-special);
  font-size: 1.1rem;
  color: var(--color-light);
}

.note-card__freq {
  font-size: 0.7rem;
  color: var(--color-secondary);
}

.note-card__desc {
  font-size: 0.65rem;
  color: var(--color-light);
  opacity: 0.5;
}
</style>
