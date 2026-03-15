// ── Types ──────────────────────────────────────────────────────────────────

export type FXName = 'delay' | 'reverb'

export interface DelaySettings {
  /** Echo repeat interval in seconds */
  time: number
  /** 0–1: how much of the delayed signal feeds back into the delay line */
  feedback: number
  /** 0–1: wet output level before mixing into the main signal */
  level: number
  /** -1 (full left) to 1 (full right). Omit for centre. */
  pan?: number
}

export interface ReverbSettings {
  /** Impulse response decay time in seconds */
  size: number
  /** 0–1: wet output level before mixing into the main signal */
  level: number
  /** -1 to 1. Omit for centre. */
  pan?: number
}

type FXSettingsMap = {
  delay: DelaySettings
  reverb: ReverbSettings
}

/** Discriminated union — narrows `settings` type from `name`. */
export type FX = { [K in FXName]: { name: K; settings: FXSettingsMap[K] } }[FXName]

// ── Factories ──────────────────────────────────────────────────────────────

export const delay  = (settings: DelaySettings):  FX => ({ name: 'delay',  settings })
export const reverb = (settings: ReverbSettings): FX => ({ name: 'reverb', settings })

// ── Internal helpers ───────────────────────────────────────────────────────

export interface FXChain {
  input:  AudioNode
  output: AudioNode
}

function withPan(ctx: AudioContext, node: AudioNode, pan?: number): AudioNode {
  if (pan == null) return node
  const panner = ctx.createStereoPanner()
  panner.pan.value = pan
  node.connect(panner)
  return panner
}

function buildDelay(ctx: AudioContext, s: DelaySettings): FXChain {
  const delayNode = ctx.createDelay(4.0)
  const feedback  = ctx.createGain()
  const level     = ctx.createGain()

  delayNode.delayTime.value = s.time
  feedback.gain.value       = s.feedback
  level.gain.value          = s.level

  // Signal path: input → delay → feedback → delay (loop) + level → output
  delayNode.connect(feedback)
  feedback.connect(delayNode)
  delayNode.connect(level)

  return { input: delayNode, output: withPan(ctx, level, s.pan) }
}

function buildReverb(ctx: AudioContext, s: ReverbSettings): FXChain {
  const convolver = ctx.createConvolver()
  const level     = ctx.createGain()

  level.gain.value = s.level
  convolver.buffer = generateImpulse(ctx, s.size)
  convolver.connect(level)

  return { input: convolver, output: withPan(ctx, level, s.pan) }
}

function generateImpulse(ctx: AudioContext, duration: number): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch)
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2)
    }
  }
  return buffer
}

// ── Public builder ─────────────────────────────────────────────────────────

export function buildFXNode(ctx: AudioContext, fx: FX): FXChain {
  if (fx.name === 'delay') return buildDelay(ctx, fx.settings)
  return buildReverb(ctx, fx.settings)
}
