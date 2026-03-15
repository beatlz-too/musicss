<template>
  <div class="page">
    <h1>Music Box</h1>
    <p>A horizontal-scroll MIDI piano roll that plays notes as they reach the right edge. Pass a score and watch it unfold — or hit Auto-play.</p>

    <music-box class="mt-3" :score="score" :color="ColorPalette.Primary" />

    <mu-code-block class="mt-3" :content="docs" />

    <h2 class="mt-4">Note Cell</h2>
    <p>The building block of the piano roll. Each cell maps to one pitch row and one beat column.</p>

    <div class="cell-demo mt-2">
      <mu-note-cell
        v-for="(cell, i) in demoCells"
        :key="i"
        :model-value="cell.active"
        :play="cell.play"
        :color="cell.color"
        :natural="cell.natural"
        :c-note="cell.cNote"
        @update:model-value="val => (cell.active = val)"
      />
    </div>

    <mu-code-block class="mt-3" :content="noteCellDocs" />
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import MusicBox from '@/components/MusicBox.vue'
import MuNoteCell from '@/components/MuNoteCell.vue'
import MuCodeBlock from '@/components/MuCodeBlock.vue'
import type { ChimeSettings } from '@/composables/useChime'
import { useChime } from '@/composables/useChime'
import { delay, reverb } from '@/utils/chime-fx'
import { NOTES, getOctave } from '@/utils/notes'
import { ColorPalette } from '@/config'

// Gymnopedie No.1 — same score used in the Magic page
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

// ── Note cell demo ────────────────────────────────────────────────────────

interface DemoCell {
  active: boolean
  play: (() => void) | null
  color: string
  natural: boolean
  cNote: boolean
  label: string
}

const demoCells = reactive<DemoCell[]>([
  { active: true,  play: null, color: ColorPalette.Primary,   natural: true,  cNote: true,  label: 'Active · C note · Primary'    },
  { active: true,  play: null, color: ColorPalette.Secondary, natural: true,  cNote: false, label: 'Active · natural · Secondary'  },
  { active: true,  play: null, color: ColorPalette.Success,   natural: false, cNote: false, label: 'Active · accidental · Success'  },
  { active: false, play: null, color: ColorPalette.Primary,   natural: true,  cNote: true,  label: 'Inactive · C note'             },
  { active: false, play: null, color: ColorPalette.Primary,   natural: true,  cNote: false, label: 'Inactive · natural'            },
  { active: false, play: null, color: ColorPalette.Primary,   natural: false, cNote: false, label: 'Inactive · accidental'         },
])

onMounted(() => {
  const { create } = useChime()
  const notes = [
    getOctave({ note: NOTES.C,  octave: 2 }),
    getOctave({ note: NOTES.E,  octave: 2 }),
    getOctave({ note: NOTES.Gs, octave: 1 }),
    getOctave({ note: NOTES.C,  octave: 2 }),
    getOctave({ note: NOTES.E,  octave: 2 }),
    getOctave({ note: NOTES.Gs, octave: 1 }),
  ]
  notes.forEach((note, i) => {
    demoCells[i]!.play = create({ note, duration: 0.6, level: 0.12 })
  })
})

const noteCellDocs = `
\`<mu-note-cell />\` is the individual cell inside the piano roll grid.
It lights up with a neon glow when active and plays its note on click.
Inactive cells can be clicked to reactivate them.

\`\`\`vue
<mu-note-cell
  v-model="isActive"
  :play="playFn"
  :color="ColorPalette.Primary"
  :natural="true"
  :c-note="false"
/>
\`\`\`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`modelValue\` | \`boolean\` | required | Whether the cell is active (lit) |
| \`play\` | \`(() => void) \\| null\` | required | Called when the cell is toggled on. \`null\` = no sound |
| \`color\` | \`string\` | required | Hex colour for the neon glow and active background |
| \`natural\` | \`boolean\` | \`false\` | Natural key — slightly lighter inactive background (white keys) |
| \`cNote\` | \`boolean\` | \`false\` | C note — adds an octave-separator border at the bottom |
`

const docs = `
\`<music-box />\` renders a 3-octave MIDI piano roll (C3–B5) that scrolls
horizontally. Notes glow with a neon effect when active. Scroll right to
trigger beats sequentially, or press **Auto-play** to step through
automatically.

Click any lit cell to toggle it off — the beat will be silent when it passes.
Click a dark cell to turn it back on.

\`\`\`vue
<music-box :score="score" :color="ColorPalette.Primary" />
\`\`\`

\`\`\`typescript
import type { ChimeSettings } from 'musicss-ui'
import { delay, reverb } from 'musicss-ui'
import { NOTES, getOctave } from 'musicss-ui'

// Each entry is one beat. null = silence.
const score: (ChimeSettings | null)[] = [
  { note: getOctave({ note: NOTES.E, octave: 2 }), duration: 2.2, level: 0.15,
    fx: [delay({ time: 0.5, feedback: 0.15, level: 0.1 }), reverb({ size: 2.5, level: 0.28 })] },
  { note: getOctave({ note: NOTES.D, octave: 2 }), duration: 2.2, level: 0.15,
    fx: [delay({ time: 0.5, feedback: 0.15, level: 0.1 }), reverb({ size: 2.5, level: 0.28 })] },
  null, // silence
  // ...
]
\`\`\`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`score\` | \`(ChimeSettings \\| null)[]\` | required | One entry per beat. \`null\` = silence |
| \`color\` | \`ColorPalette\` | \`ColorPalette.Primary\` | Neon glow colour for active cells |
`
</script>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

h2 {
  font-family: var(--font-special);
  font-size: 1.5rem;
  color: var(--color-light);
  font-weight: 400;
  margin: 0;
}

.cell-demo {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 24rem;
}
</style>
