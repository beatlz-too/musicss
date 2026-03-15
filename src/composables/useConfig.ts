import { ref, onMounted } from 'vue'
import { ColorPalette } from '@/config'
import { Scale } from '@/utils/scale'
import { NOTES } from '@/utils/notes'

// ── Helpers ───────────────────────────────────────────────────────────────────

// Semitone index (0 = C, 11 = B) for each key in NOTES
const SEMITONE_OF = Object.fromEntries(
  Object.keys(NOTES).map((key, i) => [key, i]),
) as Record<keyof typeof NOTES, number>

// Human-readable display name for each NOTES key
const NOTE_DISPLAY = Object.fromEntries(
  Object.keys(NOTES).map(key => [key, key.length === 2 ? key[0] + '#' : key]),
) as Record<string, string>

// Ascending interval (semitones) → degree description
const INTERVAL_DESC: Record<number, string> = {
  0: 'root',
  1: 'min 2nd',
  2: 'maj 2nd',
  3: 'min 3rd',
  4: 'maj 3rd',
  5: 'perf 4th',
  6: 'aug 4th',
  7: 'perf 5th',
  8: 'min 6th',
  9: 'maj 6th',
  10: 'min 7th',
  11: 'maj 7th',
}

// Reverse-maps a frequency to its { noteKey, octave }.
// Normalises to NOTES range (C3–B3) by halving/doubling, tracking octave offset.
function freqToNote(freq: number): { key: string; octave: number } {
  const C3 = NOTES.C
  let f = freq
  let octave = 3
  while (f >= C3 * 2) { f /= 2; octave++ }
  while (f < C3)      { f *= 2; octave-- }
  for (const [key, noteFreq] of Object.entries(NOTES)) {
    if (Math.abs((noteFreq as number) - f) < 0.15) return { key, octave }
  }
  return { key: '?', octave }
}

// ── Exported composable ───────────────────────────────────────────────────────

export function useConfig() {
  // Colors — one entry per ColorPalette key; updates automatically when config.ts changes
  const colors = Object.entries(ColorPalette).map(([key, value]) => ({
    key,
    variable: `--color-${key.toLowerCase()}`,
    value,
  }))

  // Scale — derived from Scale + NOTES; describes each degree with note name and interval
  const rootNote = freqToNote(Scale[1])
  const rootSemitone = SEMITONE_OF[rootNote.key as keyof typeof NOTES] ?? 0

  const scale = (Object.entries(Scale) as [string, number][]).map(([degree, freq]) => {
    const { key, octave } = freqToNote(freq)
    const semitone = SEMITONE_OF[key as keyof typeof NOTES] ?? 0
    const octaveDiff = octave - rootNote.octave
    const interval = (semitone - rootSemitone + octaveDiff * 12 + 12) % 12
    return {
      degree: Number(degree),
      name: `${NOTE_DISPLAY[key]}${octave}`,
      freq: freq.toFixed(2),
      desc: INTERVAL_DESC[interval] ?? `+${interval} semitones`,
    }
  })

  // Fonts — read from live CSS custom properties since they live in variables.css, not config.ts
  const fonts = ref([
    { variable: '--font-special', value: '', desc: 'Headings, buttons, labels' },
    { variable: '--font-main',    value: '', desc: 'Body text, code' },
  ])

  onMounted(() => {
    const style = getComputedStyle(document.documentElement)
    fonts.value = fonts.value.map(f => ({
      ...f,
      value: style.getPropertyValue(f.variable).trim(),
    }))
  })

  return { colors, scale, fonts }
}
