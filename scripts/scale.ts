import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

const SCALE_PATH = resolve(import.meta.dir, '../src/utils/scale.ts')

// Chromatic notes C3–B3, matching the NOTES object in notes.ts
const CHROMATIC = [
  { key: 'C',  display: 'C',  semitone: 0  },
  { key: 'Cs', display: 'C#', semitone: 1  },
  { key: 'D',  display: 'D',  semitone: 2  },
  { key: 'Ds', display: 'D#', semitone: 3  },
  { key: 'E',  display: 'E',  semitone: 4  },
  { key: 'F',  display: 'F',  semitone: 5  },
  { key: 'Fs', display: 'F#', semitone: 6  },
  { key: 'G',  display: 'G',  semitone: 7  },
  { key: 'Gs', display: 'G#', semitone: 8  },
  { key: 'A',  display: 'A',  semitone: 9  },
  { key: 'As', display: 'A#', semitone: 10 },
  { key: 'B',  display: 'B',  semitone: 11 },
]

// Input spelling → NOTES key (handles sharps and flats)
const NOTE_ALIASES: Record<string, string> = {
  C: 'C', 'C#': 'Cs', Db: 'Cs',
  D: 'D', 'D#': 'Ds', Eb: 'Ds',
  E: 'E', Fb: 'E',
  F: 'F', 'E#': 'F', 'F#': 'Fs', Gb: 'Fs',
  G: 'G', 'G#': 'Gs', Ab: 'Gs',
  A: 'A', 'A#': 'As', Bb: 'As',
  B: 'B', Cb: 'B',
}

// Interval pattern and degree descriptions for each mode
const MODES: Record<string, { intervals: number[]; degreeNames: string[] }> = {
  major:      { intervals: [0, 2, 4, 5, 7, 9, 11], degreeNames: ['root', 'maj 2nd', 'maj 3rd', '4th',               '5th', 'maj 6th', 'maj 7th'] },
  ionian:     { intervals: [0, 2, 4, 5, 7, 9, 11], degreeNames: ['root', 'maj 2nd', 'maj 3rd', '4th',               '5th', 'maj 6th', 'maj 7th'] },
  dorian:     { intervals: [0, 2, 3, 5, 7, 9, 10], degreeNames: ['root', 'maj 2nd', 'min 3rd', '4th',               '5th', 'maj 6th', 'min 7th'] },
  phrygian:   { intervals: [0, 1, 3, 5, 7, 8, 10], degreeNames: ['root', 'min 2nd', 'min 3rd', '4th',               '5th', 'min 6th', 'min 7th'] },
  lydian:     { intervals: [0, 2, 4, 6, 7, 9, 11], degreeNames: ['root', 'maj 2nd', 'maj 3rd', '#4, Lydian colour', '5th', 'maj 6th', 'maj 7th'] },
  mixolydian: { intervals: [0, 2, 4, 5, 7, 9, 10], degreeNames: ['root', 'maj 2nd', 'maj 3rd', '4th',               '5th', 'maj 6th', 'min 7th'] },
  minor:      { intervals: [0, 2, 3, 5, 7, 8, 10], degreeNames: ['root', 'maj 2nd', 'min 3rd', '4th',               '5th', 'min 6th', 'min 7th'] },
  aeolian:    { intervals: [0, 2, 3, 5, 7, 8, 10], degreeNames: ['root', 'maj 2nd', 'min 3rd', '4th',               '5th', 'min 6th', 'min 7th'] },
  locrian:    { intervals: [0, 1, 3, 5, 6, 8, 10], degreeNames: ['root', 'min 2nd', 'min 3rd', '4th',               'dim 5th', 'min 6th', 'min 7th'] },
}

// Returns the triad quality for scale degree i (0-indexed) given the mode's interval array.
// third/fifth are computed by stepping +2/+4 scale positions upward, adding 12 if the
// index wraps past 7 (i.e. the note is in the next octave relative to degree i).
function chordQuality(i: number, intervals: number[]): string {
  const third = intervals[(i + 2) % 7] + (i + 2 >= 7 ? 12 : 0) - intervals[i]
  const fifth  = intervals[(i + 4) % 7] + (i + 4 >= 7 ? 12 : 0) - intervals[i]
  if (third === 4 && fifth === 7) return 'maj'
  if (third === 3 && fifth === 7) return 'min'
  if (third === 3 && fifth === 6) return 'dim'
  if (third === 4 && fifth === 8) return 'aug'
  return `(${third}/${fifth})`
}

function usage() {
  console.log('Usage: bun run scale <root> <mode>')
  console.log()
  console.log('Roots:  C  C#  Db  D  D#  Eb  E  F  F#  Gb  G  G#  Ab  A  A#  Bb  B')
  console.log('Modes: ', Object.keys(MODES).join('  '))
  console.log()
  console.log('Examples:')
  console.log('  bun run scale B lydian')
  console.log('  bun run scale C major')
  console.log('  bun run scale D dorian')
  process.exit(0)
}

// ── Parse args ────────────────────────────────────────────────────────────────

const args = process.argv.slice(2)
if (args.length < 2 || args.includes('--help') || args.includes('-h')) usage()

const [rootInput, modeInput] = args

const rootKey = NOTE_ALIASES[rootInput]
if (!rootKey) {
  console.error(`Unknown root note: "${rootInput}". Run with --help to see valid roots.`)
  process.exit(1)
}

const mode = MODES[modeInput.toLowerCase()]
if (!mode) {
  console.error(`Unknown mode: "${modeInput}". Valid modes: ${Object.keys(MODES).join(', ')}`)
  process.exit(1)
}

// ── Build scale degrees ───────────────────────────────────────────────────────

const rootChroma = CHROMATIC.find(n => n.key === rootKey)!
const rootSemitone = rootChroma.semitone
const modeName  = modeInput.charAt(0).toUpperCase() + modeInput.slice(1).toLowerCase()
const scaleName = `${rootChroma.display} ${modeName}`

const degrees = mode.intervals.map((interval, i) => {
  const semitone   = (rootSemitone + interval) % 12
  const octaveShift = rootSemitone + interval >= 12 ? 1 : 0
  const note        = CHROMATIC[semitone]
  return {
    note,
    octaveShift,
    octaveNum: 3 + octaveShift,
    degreeName: mode.degreeNames[i],
  }
})

// ── Generate Scale constant block ─────────────────────────────────────────────

// All lines with a getOctave() call are ~48 chars; short NOTES.X lines get padded
// to the same column so comments align.
const COMMENT_COL = 51

const scaleLines = degrees.map((d, i) => {
  const noteLabel = `${d.note.display}${d.octaveNum}`
  const comment   = `// ${noteLabel.padEnd(3)} — ${d.degreeName}`

  let line: string
  if (d.octaveShift === 0) {
    line = `  ${i + 1}: NOTES.${d.note.key},`
  } else {
    line = `  ${i + 1}: getOctave({ note: NOTES.${d.note.key}, octave: 1 }),`
  }

  return line.padEnd(COMMENT_COL) + comment
}).join('\n')

const noteWalk   = degrees.map(d => `${d.note.display}${d.octaveNum}`).join(', ')
const rootOctave = degrees[0].octaveNum

const newScaleBlock = `/**
 * ${scaleName} scale — the default musicss.ui scale.
 *
 * All seven degrees are expressed in terms of NOTES (octave 3) + getOctave,
 * so swapping the base scale later only requires changing these mappings.
 *
 * Degrees: ${noteWalk}.
 *
 * To use a note at a specific octave:
 *   getOctave({ note: Scale[1], octave: 1 })  // ${rootChroma.display}${rootOctave + 1}
 *   getOctave({ note: Scale[1], octave: 2 })  // ${rootChroma.display}${rootOctave + 2}
 */
export const Scale = {
${scaleLines}
} as const`

// ── Generate ScaleChords comment ──────────────────────────────────────────────

const chordEntries = degrees.map((d, i) => {
  const quality = chordQuality(i, mode.intervals)
  return `${i + 1} → ${d.note.display}${quality}`
})

// Split 4 + 3 across two comment lines
const chordLine1 = chordEntries.slice(0, 4).map(e => e.padEnd(12)).join('').trimEnd()
const chordLine2 = chordEntries.slice(4).map(e => e.padEnd(12)).join('').trimEnd()

const fifthNote    = degrees[4]
const fifthQuality = chordQuality(4, mode.intervals)

const newScaleChordsDoc = `/**
 * Pre-built diatonic triads for every scale degree.
 *
 * ${scaleName} chords:
 *   ${chordLine1}
 *   ${chordLine2}
 *
 * For extended chords use getChord() directly:
 *   getChord({ note: Scale[5], extension: 4 }) // ${fifthNote.note.display}${fifthQuality}7
 */`

// ── Patch scale.ts ────────────────────────────────────────────────────────────

let src = readFileSync(SCALE_PATH, 'utf8')

// Replace the Scale JSDoc + const block (first /** ... */ followed by export const Scale)
src = src.replace(
  /\/\*\*[\s\S]*?\*\/\nexport const Scale = \{[\s\S]*?\} as const/,
  newScaleBlock,
)

// Replace the ScaleChords JSDoc block
src = src.replace(
  /\/\*\*\s*\n\s*\* Pre-built diatonic triads[\s\S]*?\*\//,
  newScaleChordsDoc,
)

writeFileSync(SCALE_PATH, src)

console.log(`Scale updated → ${scaleName}`)
console.log(`  Notes:  ${noteWalk}`)
console.log(`  Chords: ${chordEntries.join('  ')}`)
