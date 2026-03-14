import { NOTES, getOctave } from './notes'

/**
 * B Lydian scale — the default whimsical.ui scale.
 *
 * All seven degrees are expressed in terms of NOTES (octave 3) + getOctave,
 * so swapping the base scale later only requires changing these mappings.
 *
 * Degrees start at B3 and walk up: B3, C#4, D#4, F4, F#4, G#4, A#4.
 * The Lydian #4 (F / E#) is what gives it the characteristic shimmer.
 *
 * To use a note at a specific octave:
 *   getOctave({ note: Scale[1], octave: 1 })  // B4
 *   getOctave({ note: Scale[1], octave: 2 })  // B5
 */
export const Scale = {
  1: NOTES.B,                                    // B3  — root
  2: getOctave({ note: NOTES.Cs, octave: 1 }),   // C#4 — maj 2nd
  3: getOctave({ note: NOTES.Ds, octave: 1 }),   // D#4 — maj 3rd
  4: getOctave({ note: NOTES.F,  octave: 1 }),   // F4  — #4, Lydian colour
  5: getOctave({ note: NOTES.Fs, octave: 1 }),   // F#4 — 5th
  6: getOctave({ note: NOTES.Gs, octave: 1 }),   // G#4 — maj 6th
  7: getOctave({ note: NOTES.As, octave: 1 }),   // A#4 — maj 7th
} as const

export type ScaleDegree = keyof typeof Scale

// Internal flat array of Scale values for index-based traversal (0-indexed).
const scaleValues = Object.values(Scale) as number[]

/**
 * Reduces a frequency to the Scale's base octave so it can be matched
 * against scale degree values regardless of which octave it was played in.
 *
 * The reference window is [Scale[1], Scale[1] * 2) = [B3, B4).
 */
function normalizeToScaleOctave(freq: number): number {
  const base = Scale[1]
  let f = freq
  while (f >= base * 2) f /= 2
  while (f < base)      f *= 2
  return f
}

/**
 * Returns the 1-indexed scale degree for any frequency that belongs to the
 * current scale (any octave). Throws if the note is not in the scale.
 */
function findScaleDegree(note: number): number {
  const normalized = normalizeToScaleOctave(note)
  for (let i = 0; i < scaleValues.length; i++) {
    if (Math.abs(scaleValues[i] - normalized) < 0.1) return i + 1
  }
  throw new Error(`${note.toFixed(2)} Hz is not in the current scale`)
}

/**
 * Returns an array of frequencies forming a chord by stacking diatonic thirds
 * upward from the given root note.
 *
 * Every other scale degree is picked, wrapping octaves as needed, so the result
 * is always an ascending voicing starting from the root's original octave.
 *
 * @param note      Root frequency — accepts values from NOTES or Scale (any octave).
 * @param extension Number of chord tones: 3 = triad, 4 = 7th, 5 = 9th, … (default 3)
 *
 * @example
 * // B Lydian, C major equivalent examples in parentheses:
 * getChord({ note: Scale[1] })               // [B3, D#4, F#4]       — Bmaj  (I)
 * getChord({ note: Scale[3], extension: 4 }) // [D#4, F#4, A#4, C#5] — D#m7  (IIIm7)
 * getChord({ note: NOTES.Ds, extension: 4 }) // same — NOTES accepted too
 */
export function getChord({ note, extension = 3 }: { note: number; extension?: number }): number[] {
  const degree = findScaleDegree(note) // 1-indexed

  return Array.from({ length: extension }, (_, i) => {
    const scaleIndex  = (degree - 1 + i * 2) % 7
    const octaveWraps = Math.floor((degree - 1 + i * 2) / 7)
    return getOctave({ note: scaleValues[scaleIndex], octave: octaveWraps })
  })
}

/**
 * Pre-built diatonic triads for every scale degree.
 *
 * B Lydian chords:
 *   1 → Bmaj    2 → C#maj   3 → D#m
 *   4 → Fdim    5 → F#maj   6 → G#m    7 → A#m
 *
 * For extended chords use getChord() directly:
 *   getChord({ note: Scale[5], extension: 4 }) // F#maj7
 */
export const ScaleChords = {
  1: getChord({ note: Scale[1] }),
  2: getChord({ note: Scale[2] }),
  3: getChord({ note: Scale[3] }),
  4: getChord({ note: Scale[4] }),
  5: getChord({ note: Scale[5] }),
  6: getChord({ note: Scale[6] }),
  7: getChord({ note: Scale[7] }),
}
