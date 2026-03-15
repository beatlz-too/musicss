import { buildFXNode } from '@/utils/chime-fx'
import type { FX, FXChain } from '@/utils/chime-fx'
import { Scale, getChord } from '@/utils/scale'
import { getOctave } from '@/utils/notes'

export type { FX, FXName, DelaySettings, ReverbSettings } from '@/utils/chime-fx'

// ── Types ──────────────────────────────────────────────────────────────────

export interface ChimeSettings {
  /** Frequency in Hz */
  note: number
  /** Peak oscillator gain (default: 0.2) */
  level?: number
  /** Envelope attack in seconds (default: 0.02) */
  attack?: number
  /** Note duration in seconds (default: 0.8) */
  duration?: number
  fx?: FX[]
}

// ── Shared AudioContext + master bus ───────────────────────────────────────

let audioCtx:  AudioContext | null = null
let masterBus: GainNode     | null = null

function getAudioContext(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

/**
 * Single shared output bus: GainNode → hard limiter → destination.
 * All voices route here so the limiter sees the full summed signal,
 * preventing clipping when many notes fire simultaneously.
 */
function getMasterBus(ctx: AudioContext): GainNode {
  if (masterBus) return masterBus

  const gain = ctx.createGain()
  gain.gain.value = 0.85 // a little headroom before the limiter

  // Brick-wall limiter: threshold just below 0 dBFS, ratio 20:1, instant attack.
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -3
  limiter.knee.value      = 0
  limiter.ratio.value     = 20
  limiter.attack.value    = 0.001
  limiter.release.value   = 0.1

  gain.connect(limiter)
  limiter.connect(ctx.destination)

  masterBus = gain
  return masterBus
}

// ── Composable ─────────────────────────────────────────────────────────────

export function useChime() {
  let _play: (() => void) | null = null

  /**
   * Prepares a chime from the given settings and returns a play function.
   * Safe to call before user interaction — the AudioContext and FX nodes are
   * built lazily on the first play() call, then reused on every subsequent one.
   * This means reverb impulse responses are only computed once per created chime.
   *
   * Also stores the play function internally so the composable's play() method
   * can be used as a shorthand after create().
   */
  function create(settings: ChimeSettings): () => void {
    let fxChains: FXChain[] | null = null

    function ensureGraph() {
      if (fxChains) return
      const ctx = getAudioContext()
      fxChains = (settings.fx ?? []).map(fx => buildFXNode(ctx, fx))
    }

    function playFn() {
      ensureGraph()

      const ctx      = getAudioContext()
      const bus      = getMasterBus(ctx)
      const duration = settings.duration ?? 0.8
      const attack   = settings.attack   ?? 0.02
      const level    = settings.level    ?? 0.2
      const now      = ctx.currentTime

      // Fresh oscillator + dry gain each play; FX chains and master bus are reused.
      const dryGain = ctx.createGain()
      dryGain.connect(bus)

      for (const chain of fxChains!) {
        dryGain.connect(chain.input)
        chain.output.connect(bus)
      }

      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(settings.note, now)
      osc.connect(dryGain)

      dryGain.gain.setValueAtTime(0, now)
      dryGain.gain.linearRampToValueAtTime(level, now + attack)
      dryGain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      osc.start(now)
      osc.stop(now + duration)
    }

    _play = playFn
    return playFn
  }

  /** Plays the most recently created chime. */
  function play() {
    _play?.()
  }

  return { create, play }
}

// ── Magic arpeggio ─────────────────────────────────────────────────────────
// Kept as a standalone export so SOUND_FX.magic can reference it directly
// without needing a composable instance.

export function playMagic() {
  const { create } = useChime()
  const notes = getChord({ note: Scale[1], extension: 7 })
    .map(f => getOctave({ note: f, octave: 1 }))

  notes.forEach((note, i) => {
    setTimeout(() => {
      create({
        note,
        level:    0.07,
        attack:   0.18,
        duration: 3.2,
        fx: [{ name: 'delay', settings: { time: 0.94, feedback: 0.42, level: 0.42 } }],
      })()
    }, i * 95)
  })
}
