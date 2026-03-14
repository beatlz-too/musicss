/**
 * Chromatic scale — C3 to B3 (A4 = 440 Hz reference).
 * All frequencies in this object are the base octave.
 * Use getOctave() to shift to higher or lower octaves.
 */
export const NOTES = {
  C:  130.81,
  Cs: 138.59, // C# / Db
  D:  146.83,
  Ds: 155.56, // D# / Eb
  E:  164.81,
  F:  174.61,
  Fs: 185.00, // F# / Gb
  G:  196.00,
  Gs: 207.65, // G# / Ab
  A:  220.00,
  As: 233.08, // A# / Bb
  B:  246.94,
} as const

export type NoteName = keyof typeof NOTES

/**
 * Shifts a frequency by N octaves.
 * octave:  1 → one octave up   (× 2)
 * octave: -1 → one octave down (÷ 2)
 *
 * @example
 * getOctave({ note: NOTES.A, octave: 1 })  // A4 = 440
 * getOctave({ note: NOTES.A, octave: 2 })  // A5 = 880
 * getOctave({ note: NOTES.A, octave: -1 }) // A2 = 110
 */
export function getOctave({ note, octave }: { note: number; octave: number }): number {
  return note * Math.pow(2, octave)
}
