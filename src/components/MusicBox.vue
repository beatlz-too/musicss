<template>
  <div class="music-box" ref="boxRef">
    <div class="music-box__inner">
      <!-- Intro panel — fills the visible container width -->
      <div class="music-box__intro" ref="introRef">
        <div class="music-box__intro__text">
          <wacky-text v-if="!isReady">Click to load music box</wacky-text>
          <wacky-text v-else>Scroll right to play →</wacky-text>
        </div>
        <div style="width: 7rem">
          <mu-button :color="color" @click="handleButtonClick">
            {{ !isReady ? 'Load music' : isAutoPlaying ? 'Stop' : 'Auto-play' }}
          </mu-button>
        </div>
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
import { ColorPalette } from '@/config'
import { useChime } from '@/composables/useChime'
import type { ChimeSettings } from '@/composables/useChime'
import { NOTES, getOctave } from '@/utils/notes'
import type { NoteName } from '@/utils/notes'
import MuButton from './MuButton.vue'
import MuNoteCell from './MuNoteCell.vue'
import WackyText from './WackyText.vue'

// ── Constants ───────────────────────────────────────────────────────────────

const BEAT_MS = 600 // ms per beat at auto-play

// ── Pitch row definitions (B5 → C3, high to low) ────────────────────────────

const CHROMATIC_HIGH_TO_LOW = (Object.keys(NOTES) as NoteName[]).slice().reverse()
const NATURALS = new Set(CHROMATIC_HIGH_TO_LOW.filter((n) => !n.includes('s')))

const pitchRows = ([2, 1, 0] as const).flatMap((shift) =>
  CHROMATIC_HIGH_TO_LOW.map((name) => ({
    name,
    displayOctave: 3 + shift,
    freq: getOctave({ note: NOTES[name], octave: shift }),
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
const isReady = ref(false)

let columnPlays: ((() => void) | null)[] = []
let pitchRowPlays: (() => void)[] = []
let chimeCreate: ((s: ChimeSettings) => () => void) | null = null
let observer: IntersectionObserver | null = null
let autoPlayRaf: number | null = null

const recentlyTriggered = new Set<number>()

// ── Lifecycle ────────────────────────────────────────────────────────────────

onMounted(() => {
  const boxEl = boxRef.value!

  // Stretch intro panel to match visible container
  if (introRef.value) introRef.value.style.minWidth = `${boxEl.clientWidth}px`
})

function setupObserver() {
  const boxEl = boxRef.value!
  const { create } = useChime()

  chimeCreate = create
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
}

onUnmounted(() => {
  observer?.disconnect()
  if (autoPlayRaf !== null) cancelAnimationFrame(autoPlayRaf)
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
  if (row === undefined) return

  row[rowIdx] = val

  // Recompile column play function — collect ALL active rows so chords work
  if (chimeCreate !== null) {
    const activeIndices = row.reduce<number[]>((acc, v, i) => (v ? [...acc, i] : acc), [])
    if (activeIndices.length === 0) {
      columnPlays[col] = null
    } else {
      const plays = activeIndices.map((idx) => {
        const pitchRow = pitchRows[idx]!
        const original = props.score[col]
        return chimeCreate!(
          original
            ? { ...original, note: pitchRow.freq }
            : { note: pitchRow.freq, duration: 0.55, level: 0.12 },
        )
      })
      columnPlays[col] = () => plays.forEach((p) => p())
    }
  }
}

function handleButtonClick() {
  if (!isReady.value) {
    loadMusicBox()
  } else {
    toggleAutoPlay()
  }
}

function loadMusicBox() {
  setupObserver()
  // Play a C4 chime as the "ready" confirmation sound
  const c4Idx = pitchRows.findIndex((r) => r.name === 'C' && r.displayOctave === 4)
  pitchRowPlays[c4Idx]?.()
  isReady.value = true
}

function toggleAutoPlay() {
  isAutoPlaying.value ? stopAutoPlay() : startAutoPlay()
}

function startAutoPlay() {
  isAutoPlaying.value = true

  const boxEl = boxRef.value!
  const firstColEl = boxEl.querySelector<HTMLElement>('[data-col="0"]')
  const colWidth = firstColEl?.offsetWidth ?? 64
  const pxPerMs = colWidth / BEAT_MS

  const startScroll = boxEl.scrollLeft
  const lastColEl = boxEl.querySelector<HTMLElement>(`[data-col="${props.score.length - 1}"]`)
  const lastColLeft = lastColEl
    ? boxEl.scrollLeft + lastColEl.getBoundingClientRect().left - boxEl.getBoundingClientRect().left
    : (props.score.length - 1) * colWidth
  // Stop once the last column's left edge has passed the right boundary
  const targetScroll = lastColLeft - boxEl.clientWidth + colWidth

  let startTime: number | null = null

  function frame(now: number) {
    if (!isAutoPlaying.value) return
    if (startTime === null) startTime = now

    const newScroll = startScroll + (now - startTime) * pxPerMs
    if (newScroll >= targetScroll) {
      boxEl.scrollLeft = targetScroll
      stopAutoPlay()
      return
    }

    boxEl.scrollLeft = newScroll
    autoPlayRaf = requestAnimationFrame(frame)
  }

  autoPlayRaf = requestAnimationFrame(frame)
}

function stopAutoPlay() {
  isAutoPlaying.value = false
  if (autoPlayRaf !== null) {
    cancelAnimationFrame(autoPlayRaf)
    autoPlayRaf = null
  }
}
</script>

<style scoped>
.music-box {
  --row-height: 1rem;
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

.music-box__intro__text :deep(.wacky) {
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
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
  height: var(--row-height);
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
