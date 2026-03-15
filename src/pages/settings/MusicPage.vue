<template>
  <div class="page">
    <h1>Music</h1>

    <div class="scale-notes mt-2">
      <magic
        v-for="(note, i) in scale"
        :key="note.degree"
        class="note-magic"
        :config="{ event: 'click', soundFX: notePlays[i], colorFX: 'rainbow' }"
      >
        <div class="note-card">
          <span class="note-card__degree">{{ note.degree }}</span>
          <span class="note-card__name">{{ note.name }}</span>
          <code class="note-card__freq">{{ note.freq }} Hz</code>
          <code class="note-card__desc">{{ note.desc }}</code>
        </div>
      </magic>
    </div>

    <mu-code-block :content="docs" />

    <h2 class="mt-4">Effects (FX)</h2>
    <mu-code-block :content="fxDocs" />

    <div class="fx-demos mt-2">
      <magic
        v-for="demo in fxDemos"
        :key="demo.label"
        class="fx-magic"
        :config="{ event: 'click', soundFX: demo.play, colorFX: 'rainbow' }"
      >
        <div class="fx-card">
          <span class="fx-card__label">{{ demo.label }}</span>
          <code class="fx-card__detail" v-for="line in demo.detail" :key="line">{{ line }}</code>
        </div>
      </magic>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import Magic from '@/components/Magic.vue'
import { useConfig } from '@/composables/useConfig'
import { useChime } from '@/composables/useChime'
import { delay, reverb } from '@/utils/chime-fx'
import { Scale } from '@/utils/scale'
import { getOctave } from '@/utils/notes'

const { scale } = useConfig()
const { create } = useChime()

// One preloaded play fn per scale degree — FX graph built lazily on first click.
const notePlays = scale.map(note =>
  create({ note: parseFloat(note.freq), fx: [delay({ time: 0.375, feedback: 0.22, level: 0.22 })] }),
)

// ── FX demos ──────────────────────────────────────────────────────────────
// All play the same note (B4) so the only variable is the effect chain.
const ROOT = getOctave({ note: Scale[1], octave: 1 }) // B4 — 493.88 Hz

const fxDemos = [
  {
    label:  'Dry',
    detail: ['no fx', 'clean sine tone'],
    play:   create({ note: ROOT }),
  },
  {
    label:  'Delay',
    detail: ['time: 0.375s', 'feedback: 0.35', 'level: 0.4'],
    play:   create({
      note: ROOT,
      fx:   [delay({ time: 0.375, feedback: 0.35, level: 0.4 })],
    }),
  },
  {
    label:  'Reverb',
    detail: ['size: 2.5s', 'level: 0.5'],
    play:   create({
      note: ROOT,
      fx:   [reverb({ size: 2.5, level: 0.5 })],
    }),
  },
  {
    label:  'Delay + Reverb',
    detail: ['delay 0.375s / 0.25fb', 'reverb 1.8s / 0.35'],
    play:   create({
      note: ROOT,
      fx:   [
        delay({ time: 0.375, feedback: 0.25, level: 0.25 }),
        reverb({ size: 1.8,  level: 0.35 }),
      ],
    }),
  },
  {
    label:  'Panned delay',
    detail: ['time: 0.5s', 'feedback: 0.3', 'pan: 0.7 right'],
    play:   create({
      note: ROOT,
      fx:   [delay({ time: 0.5, feedback: 0.3, level: 0.5, pan: 0.7 })],
    }),
  },
  {
    label:  'Long room',
    detail: ['size: 5s', 'level: 0.35', 'pan: -0.4 left'],
    play:   create({
      note: ROOT,
      fx:   [reverb({ size: 5, level: 0.35, pan: -0.4 })],
    }),
  },
]

const fxDocs = `
Pass an \`fx\` array to \`create()\` to layer effects onto any chime.
Effects mix in **parallel** — each receives the dry signal and adds its wet
output to the compressor. Order doesn't matter; stack as many as you like.

\`\`\`typescript
import { useChime } from 'musicss-ui'
import { delay, reverb } from 'musicss-ui'
import { Scale } from 'musicss-ui'

const { create } = useChime()

// create() is safe at setup / module level — AudioContext is lazy.
const playDry = create({ note: Scale[1] })

const playDelayed = create({
  note: Scale[1],
  fx: [delay({ time: 0.375, feedback: 0.22, level: 0.35 })],
})

const playReverb = create({
  note: Scale[1],
  fx: [reverb({ size: 2.5, level: 0.45 })],
})

// Stack both — they run in parallel, not in series.
const playBoth = create({
  note: Scale[1],
  fx: [
    delay({ time: 0.375, feedback: 0.22, level: 0.22 }),
    reverb({ size: 1.8,  level: 0.3  }),
  ],
})
\`\`\`

### delay({ time, feedback, level, pan? })

| Param | Type | Description |
|-------|------|-------------|
| \`time\` | \`number\` | Echo repeat interval in seconds |
| \`feedback\` | \`number\` | 0–1 — how much feeds back (closer to 1 = longer tail) |
| \`level\` | \`number\` | 0–1 — wet mix volume |
| \`pan\` | \`number?\` | -1 (left) to 1 (right) — stereo placement of the echo |

### reverb({ size, level, pan? })

| Param | Type | Description |
|-------|------|-------------|
| \`size\` | \`number\` | Room decay time in seconds |
| \`level\` | \`number\` | 0–1 — wet mix volume |
| \`pan\` | \`number?\` | -1 to 1 — stereo placement of the reverb tail |

The reverb uses a synthetic impulse response (exponential white-noise decay),
generated once per \`create()\` call and reused on every subsequent play.
`

const docs = computed(() => {
  const scaleBlock = scale.map((n) => `  ${n.degree}: /* ${n.name} — ${n.desc} */`).join('\n')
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

## Using \`NOTES\` for non-diatonic tones

\`Scale\` is diatonic — it only knows the seven notes of the current mode.
\`NOTES\` is the full chromatic set (C3–B3), so you can reach any of the twelve
pitches regardless of what scale is loaded. Pair it with \`getOctave\` to place
the note in any register, then hand the result to \`useChime\`'s \`play()\` directly.

\`\`\`typescript
import { NOTES, getOctave } from 'musicss-ui'
import { useChime } from 'musicss-ui'

const { play } = useChime()

// B Lydian has no C natural — but you can still play one
play(NOTES.C)                                       // C3 — low, ominous
play(getOctave({ note: NOTES.C, octave: 2 }))       // C5 — bright dissonance

// Tritone below the root — maximum tension against B Lydian
play(getOctave({ note: NOTES.F, octave: -1 }))      // F2

// Chromatic passing tone between Scale[2] (C#4) and Scale[3] (D#4)
play(getOctave({ note: NOTES.D, octave: 1 }))       // D4 — the missing step

// A flat-6 colour note — haunting over a Lydian chord
play(getOctave({ note: NOTES.G, octave: 1 }))       // G4 — not in B Lydian
\`\`\`

\`NOTES\` values are always octave 3. The scale itself starts at B3 and climbs
to A#4, so \`octave: 1\` is the most natural register for mid-range passing tones.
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

.note-magic {
  --magic-bg: var(--color-dark);
  --magic-border-color: rgba(255, 255, 255, 0.1);
  flex: 1;
  min-width: 7rem;
  cursor: pointer;
}

.note-card {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  background: var(--color-dark);
  border-radius: 0.25rem;
  padding: 0.75rem;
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

h2 {
  font-family: var(--font-special);
  font-size: 1.5rem;
  color: var(--color-light);
  font-weight: 400;
  margin: 0;
}

.fx-demos {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.fx-magic {
  --magic-bg: var(--color-dark);
  --magic-border-color: rgba(255, 255, 255, 0.1);
  flex: 1;
  min-width: 9rem;
  cursor: pointer;
}

.fx-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  background: var(--color-dark);
  border-radius: 0.25rem;
  padding: 0.75rem;
}

.fx-card__label {
  font-family: var(--font-special);
  font-size: 1.1rem;
  color: var(--color-primary);
  line-height: 1;
  margin-bottom: 0.2rem;
}

.fx-card__detail {
  font-size: 0.65rem;
  color: var(--color-light);
  opacity: 0.5;
}
</style>
