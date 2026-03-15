<template>
  <div class="music-box" ref="boxRef">
    <div class="music-box__inner">
      <!-- Intro panel — fills the visible container width -->
      <div class="music-box__intro" ref="introRef">
        <div class="music-box__intro__text">
          <wacky-text :style="{ fontSize: '1.5rem' }">Scroll right to play</wacky-text>
        </div>
        <mu-button :size="Sizes.SM" :color="color" @click="toggleAutoPlay">
          {{ isAutoPlaying ? 'Stop' : 'Auto-play' }}
        </mu-button>
      </div>

      <!-- Piano roll -->
      <div class="music-box__roll">
        <!-- Pitch key strip on the left -->
        <div class="music-box__keys">
          <div
            v-for="(row, i) in pitchRows"
            :key="i"
            class="pitch-key"
            :class="{ 'is-natural': row.natural, 'is-c-note': row.name === 'C' }"
          />
        </div>

        <!-- Beat columns -->
        <div class="music-box__cols">
          <div
            v-for="(_, col) in score"
            :key="col"
            class="music-box__col"
            :class="{ 'is-pulsed': pulsedCol === col }"
            :data-col="String(col)"
          >
            <mu-note-cell
              v-for="(row, rowIdx) in pitchRows"
              :key="rowIdx"
              :model-value="activeGrid[col]?.[rowIdx] ?? false"
              :play="pitchRowPlays[rowIdx] ?? null"
              :color="color"
              :natural="row.natural"
              :c-note="row.name === 'C'"
              @update:model-value="(val) => toggleCell(col, rowIdx, val)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { ColorPalette, Sizes } from '@/config'
import { useChime } from '@/composables/useChime'
import type { ChimeSettings } from '@/composables/useChime'
import { NOTES, getOctave } from '@/utils/notes'
import MuButton from './MuButton.vue'
import MuNoteCell from './MuNoteCell.vue'
import WackyText from './WackyText.vue'

// ── Constants ───────────────────────────────────────────────────────────────

let COLUMN_WIDTH = 64 // px per beat column — updated from DOM in onMounted
const BEAT_MS = 600 // ms per beat at auto-play

// ── Pitch row definitions (B5 → C3, high to low) ────────────────────────────

const CHROMATIC_DESC = ['B', 'As', 'A', 'Gs', 'G', 'Fs', 'F', 'E', 'Ds', 'D', 'Cs', 'C'] as const
type CName = (typeof CHROMATIC_DESC)[number]
const NATURALS = new Set<CName>(['C', 'D', 'E', 'F', 'G', 'A', 'B'])

const pitchRows = ([2, 1, 0] as const).flatMap((shift) =>
  CHROMATIC_DESC.map((name) => ({
    name,
    displayOctave: 3 + shift,
    freq: getOctave({ note: NOTES[name as keyof typeof NOTES], octave: shift }),
    natural: NATURALS.has(name),
  })),
)

function findRowIndex(freq: number): number {
  return pitchRows.findIndex((p) => Math.abs(p.freq - freq) < 0.5)
}

// ── Props ────────────────────────────────────────────────────────────────────

const props = withDefaults(
  defineProps<{
    score: (ChimeSettings | null)[]
    color?: ColorPalette
  }>(),
  {
    color: ColorPalette.Primary,
  },
)

// ── State ────────────────────────────────────────────────────────────────────

// activeGrid[col][rowIdx] — which cells are lit
const activeGrid = reactive<boolean[][]>(
  props.score.map((beat) => {
    const rowIdx = beat ? findRowIndex(beat.note) : -1
    return pitchRows.map((_, i) => i === rowIdx)
  }),
)

const boxRef = ref<HTMLElement | null>(null)
const introRef = ref<HTMLElement | null>(null)
const pulsedCol = ref(-1)
const isAutoPlaying = ref(false)

let columnPlays: ((() => void) | null)[] = []
let pitchRowPlays: (() => void)[] = []
let observer: IntersectionObserver | null = null
let autoPlayTimer: number | null = null
let autoPlayBeat = 0

const recentlyTriggered = new Set<number>()

// ── Lifecycle ────────────────────────────────────────────────────────────────

onMounted(() => {
  const boxEl = boxRef.value!

  // Read actual column width from DOM (4rem in CSS)
  const firstCol = boxEl.querySelector<HTMLElement>('[data-col]')
  if (firstCol) COLUMN_WIDTH = firstCol.offsetWidth

  // Stretch intro panel to match visible container
  if (introRef.value) introRef.value.style.minWidth = `${boxEl.clientWidth}px`

  // Compile play functions (AudioContext is lazy — safe here)
  const { create } = useChime()

  columnPlays = props.score.map((beat) => (beat ? create(beat) : null))

  pitchRowPlays = pitchRows.map((row) => create({ note: row.freq, duration: 0.55, level: 0.12 }))

  // 1px trigger zone at the right edge — fires exactly when a column's
  // left edge crosses the right boundary of the container (true playhead)
  const margin = Math.max(0, boxEl.clientWidth - 1)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const col = parseInt((entry.target as HTMLElement).dataset.col!)
        triggerColumn(col)
      })
    },
    { root: boxEl, rootMargin: `0px 0px 0px -${margin}px`, threshold: 0 },
  )

  boxEl.querySelectorAll<HTMLElement>('[data-col]').forEach((el) => observer!.observe(el))
})

onUnmounted(() => {
  observer?.disconnect()
  if (autoPlayTimer !== null) clearInterval(autoPlayTimer)
})

// ── Playback ─────────────────────────────────────────────────────────────────

function triggerColumn(col: number) {
  if (recentlyTriggered.has(col)) return
  recentlyTriggered.add(col)
  setTimeout(() => recentlyTriggered.delete(col), 500)

  const hasActive = activeGrid[col]?.some((v) => v) ?? false
  if (hasActive) columnPlays[col]?.()

  pulsedCol.value = col
  setTimeout(() => {
    if (pulsedCol.value === col) pulsedCol.value = -1
  }, 280)
}

function toggleCell(col: number, rowIdx: number, val: boolean) {
  const row = activeGrid[col]
  if (row !== undefined) row[rowIdx] = val
}

function toggleAutoPlay() {
  isAutoPlaying.value ? stopAutoPlay() : startAutoPlay()
}

function startAutoPlay() {
  isAutoPlaying.value = true
  autoPlayBeat = 0

  const boxEl = boxRef.value!

  autoPlayTimer = window.setInterval(() => {
    if (autoPlayBeat >= props.score.length) {
      stopAutoPlay()
      return
    }

    triggerColumn(autoPlayBeat)

    // Scroll so the current beat's left edge lands on the right boundary
    // (same position the IntersectionObserver would fire at)
    const targetScroll = autoPlayBeat * COLUMN_WIDTH
    boxEl.scrollTo({ left: targetScroll, behavior: 'smooth' })

    autoPlayBeat++
  }, BEAT_MS)
}

function stopAutoPlay() {
  isAutoPlaying.value = false
  if (autoPlayTimer !== null) {
    clearInterval(autoPlayTimer)
    autoPlayTimer = null
  }
}
</script>

<style scoped>
.music-box {
  width: min(56rem, 100%);
  overflow-x: auto;
  background: var(--color-dark);
  border-radius: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  /* hide scrollbar but keep functionality */
  scrollbar-width: none;
}
.music-box::-webkit-scrollbar {
  display: none;
}

.music-box__inner {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: max-content;
  min-width: 100%;
}

/* ── Intro panel ──────────────────────────────────────────────────────────── */

.music-box__intro {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem 1.5rem;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.music-box__intro__text {
  align-self: stretch;
  position: relative;
  min-height: 1.5rem;
}

/* Center each absolutely-positioned WackyText layer within the stretched container */
.music-box__intro__text :deep(.wacky-container) {
  width: 100%;
}

.music-box__intro__text :deep(.wacky) {
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
}

.music-box__intro :deep(.mu-button) {
  width: 3rem;
  min-width: 0;
}

/* ── Piano roll ───────────────────────────────────────────────────────────── */

.music-box__roll {
  flex: 0 0 auto;
  display: flex;
  flex-direction: row;
  align-items: stretch;
}

/* Narrow pitch-key strip */
.music-box__keys {
  display: flex;
  flex-direction: column;
  width: 8px;
  flex: 0 0 8px;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.pitch-key {
  height: 2rem;
  background: rgba(255, 255, 255, 0.04);
  box-sizing: border-box;
}
.pitch-key.is-natural {
  background: rgba(255, 255, 255, 0.1);
}
.pitch-key.is-c-note {
  background: rgba(255, 255, 255, 0.18);
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

/* Beat columns */
.music-box__cols {
  display: flex;
  flex-direction: row;
}

.music-box__col {
  display: flex;
  flex-direction: column;
  width: 4rem;
  flex: 0 0 4rem;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  transition: background 0.15s;
}

.music-box__col.is-pulsed {
  background: rgba(255, 255, 255, 0.06);
}
</style>
